<script setup lang="ts">
import { NFlex, NTag, type TreeOption, type TreeSelectOption } from 'naive-ui';
import type { MaybeArray } from 'naive-ui/es/_utils';
import type { OnUpdateValue } from 'naive-ui/es/select/src/interface';
import { h, ref } from 'vue';

const props = defineProps<{
  value?: string | number | Array<string | number> | null
  keyField?: string
  labelField?: string
  placeholder?: string
  checkStrategy?: 'all' | 'parent' | 'child'
  disabled?: boolean
  multiple?: boolean
  checkable?: boolean
  fallbackOption?: TreeSelectOption[]
  options?: TreeSelectOption[]
  loading?: boolean
}>()
const emit = defineEmits<{
  'update:clear': []
  'update:scroll': []
  'update:show': []
  'update:reload': []
  'update:value': [MaybeArray<StringOrNumber>]
  'update:side-value': [MaybeArray<TreeSelectOption>]
  'blur': []
}>()

const treeSelectRef = ref()

const renderLabel = (info: { option: TreeSelectOption, checked: boolean, selected: boolean }) => {
  if (info.selected) {
    return `${info.option[props.labelField || 'name']}`
  }
  return h(NFlex, { size: 'small', align: 'center', justify: 'space-between', class: 'w-full grow flex-grow' }, () => [
    h('div', null, { default: () => `${info.option[props.labelField || 'name']}` }),
    info.option?.code ? h(NTag, { size: 'small' }, { default: () => `${info.option?.code}` }) : null,
  ])
}

const handleFilter = (pattern: string, option: TreeSelectOption) => {
  return `${option[props.labelField || 'name']}`.trim().toLowerCase().includes(pattern.toLowerCase()) || `${option?.code}`.trim().toLowerCase().includes(pattern.toLowerCase())
}

const handleUpdate = (v: MaybeArray<OnUpdateValue>, option: MaybeArray<TreeSelectOption>, meta: { node: TreeOption | null, action: 'select' | 'unselect' | 'delete' | 'clear' }) => {
  if (meta.action === 'clear') {
    emit('update:clear')
  } else if (v) {
    if (props.multiple) {
      emit('update:value', v as unknown as Array<StringOrNumber>)
      emit('update:side-value', option as TreeSelectOption[])
    } else {
      emit('update:value', v as unknown as StringOrNumber)
      emit('update:side-value', option as TreeSelectOption)
    }
  }
}

defineExpose({
  focus: () => {
    // console.log(' treeSelectRef.value:', treeSelectRef.value);
    treeSelectRef.value?.handleTriggerClick()
  },
  blur: () => {
    treeSelectRef.value?.blur()
  }
})
</script>

<template>
  <div class="min-w-36 w-full">
    <NTreeSelect
      ref="treeSelectRef"
      filterable
      default-expand-all
      show-on-focus
      max-tag-count="responsive"
      virtual-scroll
      :clearable="!multiple"
      :check-strategy="checkStrategy || 'all'"
      :consistent-menu-width="false"
      :checkable="checkable"
      :value="value ? value : null"
      :key-field="keyField || 'id'"
      :label-field="labelField || 'name'"
      :multiple="multiple"
      :placeholder="placeholder"
      :render-label="renderLabel"
      :filter="handleFilter"
      :options="(options && options.length) ? options : fallbackOption"
      :disabled="disabled"
      :loading="loading"
      @focus="emit('update:show')"
      @blur="emit('blur')"
      @update:value="handleUpdate"
    >
      <template #action>
        <NButton
          text
          block
          :disabled="disabled"
          @click="emit('update:reload')"
        ><template #icon>
            <IconRefresh size="14" />
          </template>
          刷新
        </NButton>
      </template>
    </NTreeSelect>
  </div>
</template>
