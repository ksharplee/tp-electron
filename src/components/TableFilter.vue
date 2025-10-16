<script setup lang="ts">
import type { InternalRowData, TableBaseColumn } from 'naive-ui/es/data-table/src/interface'
import { ref } from 'vue';

const props = defineProps<{
  column: TableBaseColumn<InternalRowData>
  hide: () => void
}>()
const emit = defineEmits<{
  'update:reset-all': []
  'update:reset': []
}>()
// 'update:confirmed': [FilterOptionValue[] | null | undefined]

const checkboxValues = ref(props.column.filterOptionValues)

const handleReset = () => {
  checkboxValues.value = []
  // eslint-disable-next-line vue/no-mutating-props
  props.column.filterOptionValue = null
  // eslint-disable-next-line vue/no-mutating-props
  props.column.filterOptionValues = []
  props.hide()
  emit('update:reset')

  // 触发全局筛选事件，确保表格数据更新
  window.dispatchEvent(new CustomEvent('filter-change'))
}

const handleConfirm = () => {
  // eslint-disable-next-line vue/no-mutating-props
  props.column.filterOptionValues = checkboxValues.value
  props.hide()

  // 触发全局筛选事件，确保表格数据更新
  // window.dispatchEvent(new CustomEvent('filter-change'))
}

const handleResetAll = () => {
  emit('update:reset-all')
  props.hide()

  // 触发全局筛选事件，确保表格数据更新
  window.dispatchEvent(new CustomEvent('filter-change'))
}
</script>

<template>
  <ScrollBarWithCustomHeight
    v-if="column.filterOptions && column.filterOptions.length > 0"
    :height="320"
  >
    <NCheckboxGroup v-model:value="checkboxValues">
      <NFlex vertical>
        <NCheckbox
          v-for="(item, index) in column.filterOptions"
          :key="index"
          :label="item.label"
          :value="item.value"
        />
      </NFlex>
    </NCheckboxGroup>
  </ScrollBarWithCustomHeight>
  <NCard
    size="small"
    class="!border-x-0 !border-b-0"
  >
    <template #footer>
      <NFlex
        justify="center"
        v-if="column.filterOptions && column.filterOptions.length > 0"
      >
        <NButton
          type="default"
          size="small"
          @click="handleReset"
        >重置</NButton>
        <NButton
          type="primary"
          size="small"
          @click="handleConfirm"
        >确认</NButton>
      </NFlex>
    </template>
    <template #action>
      <NButton
        block
        text
        @click="handleResetAll"
      >清除所有过滤器</NButton>
    </template>
  </NCard>
</template>
