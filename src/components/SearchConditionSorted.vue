<script setup lang="ts">
import type { FormValidationError, TreeSelectOption, FormItemRule } from 'naive-ui'
import type { MaybeArray } from 'naive-ui/es/_utils'
import type { OnUpdateValue, SelectBaseOption, SelectOption } from 'naive-ui/es/select/src/interface'
import { computed, onMounted, ref, type Component, type VNodeChild } from 'vue'
import { NTag } from 'naive-ui'
import { useDialogWithDefaults } from '@/lib/composable'
import { h } from 'vue'
import { getErrMsg } from '@/lib/functions'

type TextType = { label: string, placeholder?: string, value?: string, name: string, hide?: boolean, prefix?: Component, required?: boolean, disabled?: boolean, sort?: number }
type SelectType = { label: string, placeholder?: string, value?: string, name: string, valueField?: string, labelField?: string, hide?: boolean, disabled?: boolean, store?: FormCommonStore, hideSearch?: boolean, option?: { type: StringOrNumber }, extraQuery?: KeyValuePair, onUpdateValue?: (v: MaybeArray<OnUpdateValue> | undefined) => void, defaultLabel?: string, required?: boolean, selectOptions?: { label: string, value: string }[], renderOptions?: { label: string, key: string }[], sort?: number, multiple?: boolean }
type TreeSelectType = { label: string, placeholder?: string, value?: string, name: string, multiple?: boolean, hide?: boolean, store: FormCommonStore, disabled?: boolean, nodeId?: string, defaultLabel?: string, required?: boolean, extraQuery?: KeyValuePair, onUpdateValue?: (v: MaybeArray<TreeSelectOption> | undefined) => void, sort?: number }
type RadioType = { label: string, value?: StringOrNumber, excludeAllOption?: boolean, onUpdateValue?: (v: MaybeArray<SelectBaseOption> | undefined) => void, name: string, required?: boolean, hide?: boolean, options: { label: string, value: string, type?: string }[], sort?: number }
type DateType = { label: string, beginValue: string | undefined, beginName: string, required?: boolean, endValue: string | undefined, endName: string, type?: 'datetimerange' | 'daterange' | 'month' | 'monthrange', hide?: boolean, clearable?: boolean, sort?: number }
type NumberRangeType = { label: string, beginValue?: number | null, beginName: string, required?: boolean, endValue: number | null, endName: string, hide?: boolean, clearable?: boolean, sort?: number }
// 新增：弹窗选择器类型
type PopupType = {
  label: string,
  placeholder?: string,
  value?: string | string[],
  displayValue?: string,
  name: string,
  hide?: boolean,
  required?: boolean,
  disabled?: boolean,
  modalComponent?: Component,
  modalProps?: Record<string, unknown>,
  multiple?: boolean,
  displayField?: string,
  valueField?: string,
  store?: FormCommonStore,
  title?: string,
  sort?: number
  extraQuery?: Partial<PagedRequestQuery>
  hideBottom?: boolean // 是否隐藏底部按钮
}

const { dialogError } = useDialogWithDefaults()
const { permissionCode, dense, options, search, enableTransition } = defineProps<{
  options?: {
    text?: TextType[]
    radio?: RadioType[]
    date?: DateType[]
    select?: SelectType[]
    treeSelect?: TreeSelectType[]
    popup?: PopupType[]
    numberRange?: NumberRangeType[]
  },
  search?: {
    [property: string]: StringOrNumber
  },
  permissionCode?: string
  showToggle?: boolean
  dense?: boolean
  grid?: boolean
  enableTransition?: boolean
  hideButtons?: boolean
}>()
const emit = defineEmits<{
  'update:confirm': []
  'update:reset': []
  'update:value': [string, string | number | boolean | string[] | null]
}>()
const rules = ref<{
  [property: string]: FormItemRule
}>({})
const showAll = ref(false)
const formRef = ref()
const optionKeys = [
  'text',
  'radio',
  'date',
  'select',
  'treeSelect',
  'popup',
  'numberRange'
] as const

type OptionKey = typeof optionKeys[number]

const computedOptions = computed(() => {
  const result: any[] = []
  optionKeys.forEach((key) => {
    const items = (options as Record<OptionKey, any[]>)[key]
    items?.forEach(item => {
      result.push({
        ...item,
        fieldType: key,
        sort: item.sort || 99
      })
    })
  })
  // 按sort字段从小到大排序
  return result.sort((a, b) => (a.sort || 99) - (b.sort || 99))
})

// 辅助函数：根据组件类型处理事件值
const handleUpdateValue = (name: string, value: unknown): void => {
  emit('update:value', name, value as string | number | boolean | string[] | null)
}

// 为 PopupSelector 提供专门的值转换函数
const getPopupValue = (value: unknown): string | string[] => {
  if (value === undefined || value === null) {
    return ''
  }

  return Array.isArray(value)
    ? value.map(v => String(v))
    : String(value)
}

// 提供一个特定类型的 RadioGroup 值转换函数
const getRadioValue = (value: unknown): string | number | boolean => {
  if (value === undefined || value === null) {
    return ''
  }
  if (Array.isArray(value)) {
    return value.length > 0 ? String(value[0]) : ''
  }
  return value as string | number | boolean
}


// 为多选组件创建紧凑的标签渲染函数，保持与单选相同的高度
const renderCompactTag = ({ option, handleClose }: { option: SelectOption; handleClose: () => void }): VNodeChild => {
  return h(
    NTag,
    {
      round: true,
      closable: true,
      size: 'small', // 使用小尺寸
      style: {
        height: '20px', // 固定高度，与DOM结构一致
        lineHeight: '18px', // 调整行高，与DOM结构一致
        fontSize: '12px', // 字体大小，与DOM结构一致
        padding: '0px 6px', // 内边距，与DOM结构一致
        margin: '1px 2px 1px 0px', // 外边距，与DOM结构一致
        maxWidth: '120px', // 限制最大宽度防止过长，与DOM结构一致
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        // 使用CSS变量以兼容暗色主题
        borderRadius: '10px', // 圆形两边
      },
      onClose: handleClose,
    },
    () => String(option.name || option.label || option.value)
  )
}

const handleValidate = (e?: MouseEvent) => {
  e?.preventDefault()
  formRef.value?.validate((errors: Array<FormValidationError>) => {
    if (!errors) {
      emit('update:value', 'pageNum', 1)
      emit('update:confirm')
    } else {
      dialogError({
        title: '验证失败',
        content: getErrMsg(errors)
      })
    }
  })
}

const handleReset = (e?: MouseEvent) => {
  e?.preventDefault()
  // 重置操作直接触发事件，不进行表单校验
  formRef.value?.restoreValidation()
  emit('update:reset')
}

// 应用校验规则
onMounted(() => {
  options?.text?.forEach((item: TextType) => {
    if (item.required) {
      rules.value[item.name] = {
        required: true,
        trigger: ['blur', 'input'],
        message: item.placeholder
      }
    }
  })
  options?.radio?.forEach((item: RadioType) => {
    if (item.required) {
      rules.value[item.name] = {
        required: true,
        trigger: ['blur', 'input'],
        message: '请选择' + item.label
      }
    }
  })
  options?.date?.forEach((item: DateType) => {
    if (item.required) {
      rules.value[item.beginName] = {
        required: true,
        trigger: ['blur', 'input'],
        message: '请选择' + item.label
      }
      rules.value[item.endName] = {
        required: true,
        trigger: ['blur', 'input'],
        message: '请选择' + item.label
      }
    }
  })
  options?.select?.forEach((item: SelectType) => {
    if (item.required) {
      rules.value[item.name] = {
        required: true,
        trigger: ['blur', 'input'],
        message: item.placeholder
      }
    }
  })
  options?.treeSelect?.forEach((item: TreeSelectType) => {
    if (item.required) {
      rules.value[item.name] = {
        required: true,
        trigger: ['blur', 'input'],
        message: item.placeholder
      }
    }
  })
  // 新增：弹窗选择器的校验规则
  options?.popup?.forEach((item: PopupType) => {
    if (item.required) {
      rules.value[item.name] = {
        required: true,
        trigger: ['blur', 'input'],
        message: item.placeholder || '请选择' + item.label
      }
    }
  })
})

// 为文本输入框提供专门的值转换函数
const getTextValue = (value: unknown): string => {
  if (value === undefined || value === null) {
    return ''
  }
  return String(value)
}

defineExpose({
  handleValidate,
  handleReset
})
</script>

<template>
  <NCard
    size="small"
    id="search-condition"
    class="mb-4"
    :bordered="grid"
    :class="{
      '-mb-4': Object.keys(rules).length
    }"
    :content-class="`${dense ? '!px-0' : ''} ${Object.keys(rules).length ? '!pt-4 !pb-0' : '!py-4'}`"
  >
    <NForm
      ref="formRef"
      size="small"
      label-placement="left"
      :class="{
        'flex-wrap': !grid,
        'gap-y-3': Object.keys(rules).length === 0
      }"
      :model="search"
      :rules="rules"
      :inline="!grid"
      :label-width="grid ? 'auto' : ''"
      :show-feedback="Object.keys(rules).length !== 0"
    >
      <!-- 使用 Grid 布局 -->
      <NGrid
        v-if="grid"
        :cols="24"
        :y-gap="Object.keys(rules).length !== 0 ? 0 : 12"
        :x-gap="16"
        responsive="screen"
        item-responsive
      >
        <template
          v-for="(item) in computedOptions"
          :key="item.name"
        >
          <NFormItemGi
            v-if="!item.hide || showAll"
            :span="(item.fieldType === 'datetimerange' || (item.fieldType === 'radio' && item.options?.length > 3)) ? '24 m:12 l:8' : '24 m:12 l:8 xl:6 xxl:4'"
            :label="item.label"
            :path="item.name"
            :required="item.required"
          >
            <NInput
              v-if="item.fieldType === 'text'"
              :value="getTextValue(item.value)"
              :placeholder="item.placeholder"
              :disabled="item.disabled"
              clearable
              @update:value="emit('update:value', item.name, $event)"
            >
              <template #prefix>
                <component
                  v-if="item.prefix"
                  :is="item.prefix"
                />
              </template>
            </NInput>
            <DateRangePicker
              v-else-if="item.fieldType === 'date'"
              :begin-date="item.beginValue"
              :end-date="item.endValue"
              :type="item.type"
              :clearable="item.clearable"
              @update:begin-date="emit('update:value', item.beginName, $event)"
              @update:end-date="emit('update:value', item.endName, $event)"
            />
            <NInputGroup
              v-else-if="item.fieldType === 'numberRange'"
              class="gap-x-2 items-center"
            >
              <NInputNumber
                v-model:value="item.beginValue"
                class="max-w-28"
                placeholder="最小值"
                :disabled="item.disabled"
                :min="0"
                :clearable="item.clearable"
                @update:value="(v: string | number | boolean | string[] | null) => emit('update:value', item.beginName, v)"
              />
              <span>-</span>
              <NInputNumber
                v-model:value="item.endValue"
                class="max-w-28"
                placeholder="最大值"
                :disabled="item.disabled"
                :min="0"
                :clearable="item.clearable"
                @update:value="(v: string | number | boolean | string[] | null) => emit('update:value', item.endName, v)"
              />
            </NInputGroup>
            <SelectionWithStore
              v-else-if="item.fieldType === 'select'"
              :render-options="item.renderOptions"
              no-status-filter
              :clearable="!item.required"
              :value-field="item.valueField"
              :style="item.multiple ? 'width: 175px;' : ''"
              :label-field="item.labelField"
              :default-label="item.defaultLabel"
              :value="item.value"
              :hide-search="item.hideSearch"
              :disabled="item.disabled"
              :extra-query="item.extraQuery"
              :store="item.store"
              :option="item.option"
              :placeholder="item.placeholder"
              :multiple="item.multiple ?? false"
              :render-tag="item.multiple ? renderCompactTag : undefined"
              @update:value="emit('update:value', item.name, $event as unknown as string | number | boolean | string[] | null)"
              @update:side-value="item.onUpdateValue && item.onUpdateValue($event)"
            />
            <TreeSelectionWithStore
              v-else-if="item.fieldType === 'treeSelect'"
              :value="item.value"
              :store="item.store"
              :disabled="item.disabled"
              :node-id="item.nodeId ?? '0'"
              :placeholder="item.placeholder"
              :default-label="item.defaultLabel"
              :extra-query="item.extraQuery"
              @update:value="emit('update:value', item.name, $event as string | string[])"
              @update:side-value="item.onUpdateValue && item.onUpdateValue($event)"
            />
            <PopupSelector
              v-else-if="item.fieldType === 'popup'"
              :value="getPopupValue(item.value)"
              :display-value="item.displayValue"
              :placeholder="item.placeholder"
              :disabled="item.disabled"
              :modal-component="item.modalComponent"
              :modal-props="item.modalProps"
              :store="item.store"
              :title="item.title"
              :extra-query="item.extraQuery"
              :multiple="item.multiple"
              :display-field="item.displayField"
              :value-field="item.valueField"
              @update:value="handleUpdateValue(item.name, $event)"
              @update:display-value="handleUpdateValue(item.name + 'DisplayValue', $event)"
            />
            <NRadioGroup
              v-else
              :value="getRadioValue(item.value)"
              name="status"
              size="small"
              @update:value="(v: unknown) => {
                if (item.onUpdateValue) {
                  item.onUpdateValue(v)
                }
                handleUpdateValue(item.name, v)
              }"
            >
              <NRadio
                v-if="!item.excludeAllOption"
                key="all"
                value=""
              >
                <NText type="default">全部</NText>
              </NRadio>
              <NRadio
                v-for="subitem in item.options"
                :key="subitem.value"
                :value="subitem.value"
              >
                <NText
                  :type="subitem.type ? subitem.type : subitem.value === '0' ? 'error' : subitem.value === '1' ? 'warning' : subitem.value === '2' ? 'success' : 'default'"
                >
                  {{ subitem.label }}</NText>
              </NRadio>
            </NRadioGroup>
          </NFormItemGi>
        </template>

        <!-- 操作按钮 -->
        <NFormItemGi span="24 m:12 l:8 xl:6 xxl:4">
          <NButton
            attr-type="submit"
            type="primary"
            size="small"
            v-button-permission="permissionCode + '-search'"
            @click="handleValidate"
          >
            <template #icon>
              <IconSearch />
            </template>
            查询
          </NButton>
          <NButton
            attr-type="reset"
            type="default"
            v-button-permission="permissionCode + '-search'"
            class="ml-3"
            secondary
            @click="handleReset"
          >
            重置
          </NButton>
        </NFormItemGi>

        <!-- 展开/收起 按钮 -->
        <NFormItemGi
          v-if="showToggle"
          span="24"
          class="!-mb-2"
        >
          <NDivider class="!-mt-0 !-mb-0">
            <NButton
              icon-placement="right"
              round
              size="small"
              quaternary
              type="primary"
              @click="showAll = !showAll"
            >
              <template #icon>
                <IconChevronDown
                  size="12"
                  class="transition-all"
                  :class="{
                    'rotate-180': showAll
                  }"
                />
              </template>
              {{ showAll ? '更少' : '更多' }}
            </NButton>
          </NDivider>
        </NFormItemGi>
        <NFormItemGi
          span="24"
          label="汇总条件"
        >
          <slot name="append" />
        </NFormItemGi>
      </NGrid>

      <!-- 非网格布局 -->
      <template v-else>
        <TransitionGroup :name="enableTransition ? 'list' : ''">
          <template
            v-for="(item) in computedOptions"
            :key="item.name"
          >
            <NFormItem
              v-if="!item.hide || showAll"
              :label="item.label"
              :path="item.name"
              :required="item.required"
            >
              <NInput
                v-if="item.fieldType === 'text'"
                :value="getTextValue(item.value)"
                :placeholder="item.placeholder"
                :disabled="item.disabled"
                clearable
                @update:value="emit('update:value', item.name, $event)"
              >
                <template #prefix>
                  <component
                    v-if="item.prefix"
                    :is="item.prefix"
                  />
                </template>
              </NInput>
              <DateRangePicker
                v-else-if="item.fieldType === 'date'"
                :begin-date="item.beginValue"
                :end-date="item.endValue"
                :type="item.type"
                :clearable="item.clearable"
                @update:begin-date="emit('update:value', item.beginName, $event)"
                @update:end-date="emit('update:value', item.endName, $event)"
              />
              <NInputGroup
                v-else-if="item.fieldType === 'numberRange'"
                class="gap-x-2 items-center"
              >
                <NInputNumber
                  v-model:value="item.beginValue"
                  class="max-w-28"
                  placeholder="开始"
                  :disabled="item.disabled"
                  :min="0"
                  :clearable="item.clearable"
                  @update:value="(v: string | number | boolean | string[] | null) => emit('update:value', item.beginName, v)"
                />
                <span>-</span>
                <NInputNumber
                  v-model:value="item.endValue"
                  class="max-w-28"
                  placeholder="结束"
                  :disabled="item.disabled"
                  :min="0"
                  :clearable="item.clearable"
                  @update:value="(v: string | number | boolean | string[] | null) => emit('update:value', item.endName, v)"
                />
              </NInputGroup>
              <SelectionWithStore
                v-else-if="item.fieldType === 'select'"
                :render-options="item.renderOptions"
                :clearable="!item.required"
                :value-field="item.valueField"
                noStatusFilter
                :label-field="item.labelField"
                :style="item.multiple ? 'width: 175px;' : ''"
                :default-label="item.defaultLabel"
                :value="item.value"
                :hide-search="item.hideSearch"
                :disabled="item.disabled"
                :extra-query="item.extraQuery"
                :store="item.store"
                :option="item.option"
                :placeholder="item.placeholder"
                :multiple="item.multiple ?? false"
                :render-tag="item.multiple ? renderCompactTag : undefined"
                @update:value="emit('update:value', item.name, $event as unknown as string | number | boolean | string[] | null)"
                @update:side-value="item.onUpdateValue && item.onUpdateValue($event)"
              />
              <TreeSelectionWithStore
                v-else-if="item.fieldType === 'treeSelect'"
                :value="item.value"
                :store="item.store"
                :disabled="item.disabled"
                :node-id="item.nodeId ?? '0'"
                :placeholder="item.placeholder"
                :default-label="item.defaultLabel"
                :extra-query="item.extraQuery"
                @update:value="emit('update:value', item.name, $event as string | string[])"
                @update:side-value="item.onUpdateValue && item.onUpdateValue($event)"
              />
              <PopupSelector
                v-else-if="item.fieldType === 'popup'"
                :value="getPopupValue(item.value)"
                :display-value="item.displayValue"
                :placeholder="item.placeholder"
                :disabled="item.disabled"
                :modal-component="item.modalComponent"
                :modal-props="item.modalProps"
                :store="item.store"
                :title="item.title"
                :extra-query="item.extraQuery"
                :multiple="item.multiple"
                :display-field="item.displayField"
                :value-field="item.valueField"
                :hide-bottom="item.hideBottom ?? false"
                @update:value="handleUpdateValue(item.name, $event)"
                @update:display-value="handleUpdateValue(item.name + 'DisplayValue', $event)"
              />
              <NRadioGroup
                v-else
                :value="getRadioValue(item.value)"
                name="status"
                size="small"
                @update:value="(v: unknown) => {
                  if (item.onUpdateValue) {
                    item.onUpdateValue(v)
                  }
                  handleUpdateValue(item.name, v)
                }"
              >
                <NRadio
                  v-if="!item.excludeAllOption"
                  key="all"
                  value=""
                >
                  <NText type="default">全部</NText>
                </NRadio>
                <NRadio
                  v-for="subitem in item.options"
                  :key="subitem.value"
                  :value="subitem.value"
                  @update:checked="item.onUpdateValue && item.onUpdateValue($event)"
                >
                  <NText
                    :type="subitem.type ? subitem.type : subitem.value === '0' ? 'error' : subitem.value === '1' ? 'warning' : subitem.value === '2' ? 'success' : 'default'"
                  >
                    {{ subitem.label }}</NText>
                </NRadio>
              </NRadioGroup>
            </NFormItem>
          </template>
        </TransitionGroup>

        <!-- 操作按钮 -->
        <NFormItem span="24 m:12 l:8 xl:6 xxl:4">
          <NButton
            v-if="!hideButtons"
            attr-type="submit"
            type="primary"
            size="small"
            @click="handleValidate"
          >
            <template #icon>
              <IconSearch />
            </template>
            查询
          </NButton>
          <NButton
            v-if="!hideButtons"
            attr-type="reset"
            type="default"
            class="ml-3"
            secondary
            @click="handleReset"
          >
            重置
          </NButton>
          <NButton
            v-if="showToggle"
            icon-placement="right"
            class="ml-5"
            round
            size="small"
            type="primary"
            quaternary
            @click="showAll = !showAll"
          >
            <template #icon>
              <IconChevronDown
                size="12"
                class="transition-all"
                :class="{
                  'rotate-180': showAll
                }"
              />
            </template>
            {{ showAll ? '更少' : '更多' }}
          </NButton>
        </NFormItem>
        <slot name="append" />
      </template>
    </NForm>
  </NCard>
</template>
<style scoped>
/* 多选标签样式优化 - 确保选择框高度为28px */
:deep(.n-base-selection-tags) {
  min-height: 28px !important;
  height: 28px !important;
  padding: 2px 26px 2px 12px !important;
}

:deep(.n-base-selection-tag-wrapper) {
  height: 22px !important;
  display: flex;
  align-items: center;
  margin: 1px 0 !important;
}

:deep(.n-tag) {
  height: 20px !important;
  line-height: 18px !important;
  font-size: 12px !important;
  padding: 0px 6px !important;
  margin: 1px 2px 1px 0px !important;
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border-radius: 10px !important;
  /* 使用Naive UI的CSS变量以兼容暗色主题 */
  border: var(--n-border) !important;
  background-color: var(--n-color) !important;
  color: var(--n-text-color) !important;
}

:deep(.n-tag__content) {
  font-size: 12px !important;
  color: var(--n-text-color) !important;
  line-height: 18px !important;
}

:deep(.n-base-close) {
  width: 16px !important;
  height: 16px !important;
  margin-left: 4px !important;
}

:deep(.n-base-close .n-base-icon) {
  width: 12px !important;
  height: 12px !important;
}

/* 确保选择器容器的高度合适 */
:deep(.v-overflow) {
  min-height: 28px !important;
  height: 28px !important;
  align-items: center;
  display: flex !important;
}

/* +N 标签样式 */
:deep(.n-base-selection-tag-wrapper:last-child .n-tag) {
  border-radius: 10px !important;
  /* 继承标准标签的CSS变量 */
  background-color: var(--n-color) !important;
  border: var(--n-border) !important;
  color: var(--n-text-color) !important;
}
</style>
