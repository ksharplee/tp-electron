<script setup lang="ts">
import type { TreeSelectOption } from 'naive-ui';
import type { MaybeArray } from 'naive-ui/es/_utils';
import { computed, ref } from 'vue';

const props = defineProps<{
  value?: StringOrNumber | StringOrNumber[] | undefined
  defaultLabel?: string | string[]
  disabled?: boolean
  placeholder?: string
  multiple?: boolean
  nodeId?: string
  checkStrategy?: "all" | "parent" | "child" | undefined
  name?: string
  store: FormCommonStore,
  noParam?: boolean,
  extraQuery?: Partial<PagedRequestQuery>
  noStatusFilter?: boolean
}>()
const emit = defineEmits<{
  'update:value': [MaybeArray<string> | undefined]
  'update:side-value': [MaybeArray<TreeSelectOption> | undefined]
  'blur': []
  'update:show': []
  'update:clear': []
}>()

const treeSelectRef = ref()
const loading = ref(false)

const fallBackOption = computed(() => {
  if (props.multiple) {
    const values = props.value as string[]
    const labels = props.defaultLabel as string[]
    return (values && values.length) ? values.map(((item, index) => ({ id: item, name: labels && labels.length > index ? labels[index] : '' }))) : []
  }
  return [{ name: props.defaultLabel ?? '', id: props.value }]
})

const loadData = () => {
  loading.value = true
  if (props.noParam) {
    props.store.loadStoreData({}).finally(() => {
      loading.value = false
    })
    return
  }
  props.store.loadStoreData(props.nodeId ?? '0', props.extraQuery).finally(() => {
    loading.value = false
  })
}

defineExpose({
  focus: () => treeSelectRef.value?.focus(),
  blur: () => treeSelectRef.value?.blur()
})
</script>

<template>
  <TreeSelectionWithRemoteAndReload
    ref="treeSelectRef"
    checkable
    :placeholder="placeholder"
    :value="value"
    :multiple="multiple"
    :options="store.currentNodeData(nodeId ?? '0')"
    :fallback-option="fallBackOption"
    :loading="loading"
    :disabled="disabled"
    :check-strategy="checkStrategy"
    @update:show="loadData"
    @update:clear="() => {
      emit('update:value', '')
      emit('update:side-value', undefined)
    }"
    @update:reload="() => {
      store.clearStoredData(nodeId ?? '0')
      loadData()
    }"
    @blur="emit('blur')"
    @focus="emit('update:show')"
    @update:value="emit('update:value', $event as string)"
    @update:side-value="emit('update:side-value', $event)"
  />
</template>
