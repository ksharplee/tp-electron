<script setup lang="ts">
import { NFlex, NSelect, NTag, NText } from 'naive-ui'
import type { MaybeArray } from 'naive-ui/es/_utils'
import type {
  OnUpdateValue,
  SelectBaseOption,
  SelectGroupOption,
  SelectMixedOption,
  SelectOption,
  SelectFallbackOption,
} from 'naive-ui/es/select/src/interface'
import { type ComputedRef, type Ref, type VNodeChild, computed, h, nextTick, onBeforeUnmount, ref } from 'vue'

const props = withDefaults(defineProps<{
  value?: StringOrNumber | StringOrNumber[]
  valueField?: string
  labelField?: string
  placeholder?: string
  disabled?: boolean
  multiple?: boolean
  tag?: boolean
  remote?: boolean
  additionalQuery?: SelectionAdditionalQueryType
  square?: boolean
  size?: 'tiny' | 'small' | 'medium' | 'large'
  filterable?: boolean
  hideSearch?: boolean
  extraQuery?: Partial<PagedRequestQuery>
  renderOptions?: { label: string; key: string }[]
  resetMenuOnOptionsChange?: boolean
  fallbackOption?: SelectFallbackOption | false | undefined
  options: SelectMixedOption[]
  loading?: boolean
  clearable?: boolean
  onCreate?: (input: string) => SelectOption | undefined
  creatable?: boolean | (() => boolean) | { value: boolean }
  renderTag?: (info: { option: SelectOption; handleClose: () => void }) => VNodeChild
}>(), {
  remote: true
})
const emit = defineEmits<{
  'clear': []
  'update:scroll': []
  'update:opened': [boolean]
  'update:show': []
  'update:reload': [string?]
  'update:value': [MaybeArray<OnUpdateValue>]
  'update:side-value': [MaybeArray<SelectBaseOption>]
  'update:search': [string]
  'blur': []
  'focus': []
  'keydown': [KeyboardEvent]
  'update:extra-query': [key: string, value: string]
}>()
const selectRef: Ref<typeof NSelect | undefined> = ref()
const renderOptionsAll = props.renderOptions ?? [
  { label: '编码', key: 'code' },
]

// 防抖间隔时间(毫秒)
const debounceInterval = 300
// 搜索防抖定时器
const searchDebounceTimer = ref<number | null>(null)
// 判断当前下拉框是否打开
const isDropdownOpen = ref(false)
// 存储最后一次搜索的内容
const currentSearchText = ref('')

// 本地创建的选项列表
const createdOptions = ref<SelectOption[]>([])

// 计算 creatable 的实际值，支持多种类型
const creatableValue = computed(() => {
  if (!props.creatable) return false
  if (typeof props.creatable === 'function') {
    return props.creatable()
  } else if (props.creatable && typeof props.creatable === 'object' && 'value' in props.creatable) {
    // 处理 ref 和 computed 类型
    return (props.creatable as Ref<boolean> | ComputedRef<boolean>).value
  } else {
    return Boolean(props.creatable ?? false)
  }
})

// 处理创建新选项的回调函数
const handleCreateOption = (input: string) => {
  if (!creatableValue.value || !input.trim()) {
    return
  }

  const searchValue = input.trim()
  // 创建的选项值直接使用用户输入的文本
  const optionValue = searchValue

  const newOption: SelectOption = {
    [props.labelField || 'name']: searchValue,
    [props.valueField || 'id']: optionValue,
    __isCreated: true
  }

  // 只支持创建一个选项，替换之前创建的选项
  createdOptions.value = [newOption]

  // 更新值，对外传递用户输入的文本
  emit('update:value', optionValue as unknown as OnUpdateValue)
  emit('update:side-value', newOption as SelectBaseOption)

  return newOption
}

// 检查并创建新选项的通用函数
const checkAndCreateOption = (searchValue: string, source: string) => {
  if (!creatableValue.value || !searchValue.trim()) {
    return false
  }

  // 检查当前搜索结果中是否已存在完全匹配的选项
  const existingOption = computedOptions.value.find(option =>
    String(option[props.labelField || 'name']).toLowerCase() === searchValue.toLowerCase()
  )

  // 如果不存在匹配的选项，则创建新选项
  if (!existingOption) {
    console.log(`通过${source}创建新选项:`, searchValue)

    // 创建新选项
    const newOption = handleCreateOption(searchValue)

    if (newOption) {
      // 清空搜索关键词
      currentSearchText.value = ''
      return true
    }
  }
  return false
}

// 计算最终的选项列表（包含创建的选项）
const computedOptions = computed(() => {
  return [...props.options, ...createdOptions.value]
})

// 统一的防抖reload函数
const triggerReload = (value?: string) => {
  // 清除之前的定时器
  if (searchDebounceTimer.value !== null) {
    clearTimeout(searchDebounceTimer.value)
  }

  // 设置新的定时器
  searchDebounceTimer.value = setTimeout(() => {
    if (isDropdownOpen.value || value === undefined) {
      emit('update:reload', value)
    }
    searchDebounceTimer.value = null
  }, debounceInterval) as unknown as number
}

// 处理下拉框显示状态变化
const handleUpdateShow = (show: boolean) => {
  isDropdownOpen.value = show
  emit('update:opened', show)
}

// 处理焦点获取
const handleFocus = () => {
  emit('focus')
}

// 处理失去焦点
const handleBlur = (e: FocusEvent) => {
  // 如果是点击下拉菜单中的内容导致的失去焦点，不触发blur事件
  const relatedTarget = e.relatedTarget as HTMLElement
  if (
    relatedTarget &&
    (relatedTarget.classList.contains('n-base-select-option') ||
      relatedTarget.closest('.n-base-select-dropdown'))
  ) {
    // 忽略这种情况，不发射blur事件
    return
  }

  emit('blur')
}

// 处理搜索输入
const handleSearch = (text: string) => {
  currentSearchText.value = text
  // 实时传递搜索关键词给父组件
  emit('update:search', text)
  triggerReload(text)
}

// 处理额外查询参数更新（如 radio 切换）
const handleExtraQueryUpdate = (key: string, value: string) => {
  emit('update:extra-query', key, value)
  // emit 后立即重新聚焦输入框，保持用户输入状态
  nextTick(() => {
    selectRef.value?.focus()
  })
}

const handleScroll = (e: Event) => {
  const currentTarget = e.currentTarget as HTMLElement
  if (
    currentTarget.scrollTop + currentTarget.offsetHeight >=
    currentTarget.scrollHeight
  ) {
    emit('update:scroll')
  }
}

const renderTag = ({
  option,
  handleClose,
}: {
  option: SelectOption
  handleClose: () => void
}) => {
  // 如果外部传入了 renderTag 函数，优先使用
  if (props.renderTag) {
    return props.renderTag({ option, handleClose })
  }

  // 默认渲染逻辑
  if (props.multiple) {
    return h(
      NTag,
      {
        round: true,
        closable: true,
        onClose: () => {
          handleClose()
        },
      },
      () => `${option[props.labelField || 'name']}`,
    )
  }
  return `${option[props.labelField || 'name']}`
}

// 修复linter警告：删除不使用的参数
const renderLabel = (option: SelectOption | SelectGroupOption) => {
  if (!props.renderOptions) {
    return h(
      NFlex,
      {
        size: 'small',
        align: 'center',
        justify: 'space-between',
        class: 'w-full grow flex-grow',
      },
      () => [
        h('div', null, {
          default: () => `${option[props.labelField || 'name'] ?? ''}`,
        }),
        option?.code
          ? h(NTag, { size: 'small' }, { default: () => `${option?.code}` })
          : null,
      ],
    )
  }
  return h(
    NFlex,
    { size: 'small', justify: 'start', vertical: true, class: 'py-1' },
    () => [
      h('div', null, {
        default: () => `${option[props.labelField || 'name'] || ''}`,
      }),
      ...renderOptionsAll.map((item: { label: string; key: string }) =>
        h(
          NText,
          { depth: 3, tag: 'div', class: 'text-xs' },
          {
            default: () =>
              option[item.key] ? `${item.label}: ${option[item.key]}` : null,
          },
        ),
      ),
    ],
  )
}

const handleFilter = (pattern: string, option: SelectOption) => {
  return (
    `${option[props.labelField || 'name']}`
      .toLowerCase()
      .includes(pattern.trim().toLowerCase()) ||
    `${option?.code}`.toLowerCase().includes(pattern.trim().toLowerCase())
  )
}

// 键盘事件处理
const handleKeyDown = (event: KeyboardEvent) => {
  // 优先处理创建选项逻辑
  if (event.key === 'Enter' || event.key === 'NumpadEnter') {
    // 如果启用创建功能且当前有搜索关键词，尝试创建选项
    if (creatableValue.value && currentSearchText.value.trim()) {
      const searchValue = currentSearchText.value.trim()

      if (checkAndCreateOption(searchValue, 'Enter键')) {
        event.preventDefault()
        event.stopPropagation()
        // 关闭下拉框
        selectRef.value?.blur()
        return
      }
    }

    // 如果没有创建选项，执行原有的Enter键逻辑
    event.preventDefault() // 防止默认行为（如提交表单）
    if (isDropdownOpen.value) {
      emit('blur')
    }
  }

  // 将键盘事件传递给父组件处理（用于其他可能的键盘事件处理）
  emit('keydown', event)
}

// 清理防抖定时器
onBeforeUnmount(() => {
  if (searchDebounceTimer.value !== null) {
    clearTimeout(searchDebounceTimer.value)
  }
})

defineExpose({
  focus: () => selectRef.value?.focus(),
  blur: () => selectRef.value?.blur(),
})
</script>

<template>
  <div
    class="w-full"
    :class="{
      'table-cell': square
    }"
  >
    <!-- :clearable="clearable === undefined ? true : clearable" -->
    <NSelect
      ref="selectRef"
      filterable
      show-on-focus
      :remote="remote"
      :reset-menu-on-options-change="resetMenuOnOptionsChange"
      max-tag-count="responsive"
      ignore-composition
      :size="size"
      :clearable="clearable"
      :consistent-menu-width="false"
      :filter="handleFilter"
      :value-field="valueField || 'id'"
      :label-field="labelField || 'name'"
      :multiple="multiple"
      :value="value ? value : null"
      :placeholder="placeholder"
      :disabled="disabled"
      :tag="tag"
      :render-tag="renderTag"
      :render-label="renderLabel"
      :options="computedOptions"
      :fallback-option="fallbackOption"
      :loading="loading"
      :on-create="creatableValue ? handleCreateOption as (label: string) => SelectOption : onCreate as (label: string) => SelectOption"
      @scroll="handleScroll"
      @clear="emit('clear')"
      @update:value="
        (
          v: MaybeArray<OnUpdateValue>,
          option: MaybeArray<SelectBaseOption>,
        ) => {
          emit('update:value', v)
          emit('update:side-value', option)
        }
      "
      @blur="handleBlur"
      @focus="handleFocus"
      @update:show="handleUpdateShow"
      @search="handleSearch"
      @keydown="handleKeyDown"
    >
      <template #action>
        <NFlex
          :wrap="false"
          align="center"
          @mousedown.prevent
        >
          <NForm
            size="small"
            label-placement="left"
            class="mr-auto"
            :show-feedback="false"
          >
            <NFormItem
              v-if="additionalQuery"
              :label="additionalQuery.label"
            >
              <NRadioGroup
                :value="extraQuery ? extraQuery[additionalQuery.key] : ''"
                @update:value="handleExtraQueryUpdate(additionalQuery.key, $event)"
                @mousedown.prevent
              >
                <NRadio
                  v-for="option in additionalQuery?.options"
                  :key="option.value"
                  :value="option.value"
                  :label="option.label"
                  @mousedown.prevent
                />
              </NRadioGroup>
            </NFormItem>
          </NForm>
          <NButton
            size="small"
            :block="!additionalQuery"
            :text="!additionalQuery"
            :class="{
              'grow': !additionalQuery
            }"
            :disabled="disabled"
            @click="triggerReload(currentSearchText)"
            @mousedown.prevent
          >
            <template #icon>
              <IconRefresh size="14" />
            </template>
            刷新
          </NButton>
        </NFlex>
        <div @mousedown.prevent>
          <slot name="action" />
        </div>
      </template>
    </NSelect>
  </div>
</template>
