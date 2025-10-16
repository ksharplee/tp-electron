<script setup lang="ts">
import { KEYBOARD_KEYS } from '@/lib/consts';
import { flattenColumns, handleTableCellNavigateDown, handleTableCellNavigateLeft, handleTableCellNavigateRight, handleTableCellNavigateUp, setActiveRowBackgroundColor } from '@/lib/functions';
import type {
  NInput,
} from 'naive-ui'
import type { RowData, TableBaseColumn, TableColumns } from 'naive-ui/es/data-table/src/interface'
import { computed, inject, nextTick, reactive, ref, unref, type ComputedRef, type Reactive, type Ref } from 'vue'
export type TableCellTextProps = {
  field: string
  label?: string
  type?: 'text' | 'textarea' | 'password'
  placeholder?: string
  align?: 'left' | 'center' | 'right'
  rowIndex: number
  width?: number
  disabled?: boolean | ((rowData: RowData) => boolean)
  rowData: RowData
  prefixString?: string
  sideValueEvent?: (rowData: RowData, v: string) => void
}
const props = defineProps<TableCellTextProps>()

const isEdit = ref(false)
const input = ref<string>('')
const divRef = ref()
const inputRef = ref<typeof NInput>()
const isFocused = computed(() => focusedCell.value === `${props.rowIndex}-${columnIndex.value}`)
const isDisabled = computed(() => {
  return (typeof props.disabled === 'boolean' ? props.disabled : props.disabled!(props.rowData)) || globalDisabled.value
})
const frameRef = ref()
const getFramePosition = () => {
  if (frameRef.value) {
    const rect = frameRef.value.getBoundingClientRect();
    return {
      top: rect.top,
      left: rect.left,
      right: rect.right,
      bottom: rect.bottom
    }
  }
}

const setValue = () => {
  input.value = props.rowData[props.field] ? (props.rowData[props.field] as string) : ''
  inputRef.value?.focus()
}

const finishInput = (setValue?: boolean) => {
  if (setValue) {
    // eslint-disable-next-line vue/no-mutating-props
    props.rowData[props.field] = input.value
  } else {
    input.value = props.rowData[props.field]
  }
  isEdit.value = false
  if (props.sideValueEvent) {
    props.sideValueEvent(props.rowData, input.value)
  }
  setActiveRowBackgroundColor(props.rowIndex, false)
}

// 在 setup 顶层调用 inject
const handleCellFocus = inject('handle-cell-focus', null) as ((rowIndex: number, columnIndex: number, columnKey: string) => void) | null

const focusCell = () => {
  focusedCell.value = `${props.rowIndex}-${columnIndex.value}`
  // 调用聚焦单元格处理函数，更新结构化的聚焦信息
  if (handleCellFocus && props.field) {
    handleCellFocus(props.rowIndex, columnIndex.value, props.field)
  }
  nextTick(() => divRef.value?.focus())
}

const startInput = () => {
  if (!isDisabled.value) {
    // 先调用 focusCell 更新聚焦信息
    focusCell()
    isEdit.value = true
    nextTick(() => {
      setValue()
    })
    setActiveRowBackgroundColor(props.rowIndex, true)
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  // 处理 Ctrl+V 粘贴事件 - 不阻止默认行为，让粘贴处理器处理
  if ((event.ctrlKey || event.metaKey) && event.key === 'v') {
    // 不阻止默认行为，让全局粘贴处理器接管
    return
  } else if (event.key === 'Enter' || event.key === 'NumpadEnter') {
    event.preventDefault();
    finishInput(true);
    if (event.shiftKey) {
      handleLeft()
    } else {
      handleRight()
    }
  } else if (event.key === 'ArrowDown') {
    event.preventDefault();
    finishInput(true);
    handleNext();
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    finishInput(true);
    handlePrev();
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    finishInput(true);
    handleLeft();
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    finishInput(true);
    handleRight();
  } else if (event.key === 'Tab') {
    event.preventDefault();
    if (event.shiftKey) {
      finishInput(true);
      handleLeft();
    } else {
      finishInput(true);
      handleRight();
    }
  } else if (event.key === 'Escape') {
    finishInput(false)
    focusCell()
  }
}

const handleKeydownAfterFocused = (event: KeyboardEvent) => {
  // 处理 Ctrl+V 粘贴事件 - 不阻止默认行为，让粘贴处理器处理
  if ((event.ctrlKey || event.metaKey) && event.key === 'v') {
    // 不阻止默认行为，让全局粘贴处理器接管
    return
  } else if (event.key === 'Enter' || event.key === 'NumpadEnter') {
    event.preventDefault();
    if (event.shiftKey) {
      handleLeft()
    } else {
      handleRight()
    }
  } else if (event.key === 'ArrowDown') {
    event.preventDefault();
    handleNext();
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    handleLeft();
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    handleRight();
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    handlePrev();
  } else if (event.key === 'Tab') {
    event.preventDefault();
    if (event.shiftKey) {
      handleLeft();
    } else {
      handleRight();
    }
  } else if (event.key === 'F2') {
    startInput()
  } else if (KEYBOARD_KEYS.includes(event.key) || event.key === ' ') {
    startInput()
    input.value = event.key
  } else if (event.key === 'Backspace') {
    input.value = ''
    startInput()
  } else if (event.key === 'Delete') {
    input.value = ''
    // eslint-disable-next-line vue/no-mutating-props
    props.rowData[props.field] = ''
  }
}

const handleAfterFocused = async () => {
  await nextTick() // 确保 DOM 已更新
  // 获取 n-input 内部的 input 元素
  const inputEl = inputRef.value?.$el?.querySelector('input')
  if (inputEl) {
    inputEl.select() // 全选输入框内容
  }
}

const handleNext = () => {
  const reachedEnd = handleTableCellNavigateDown(columnIndex.value, props.rowIndex, scopeKey)
  if (reachedEnd && fireWhenReachEnd && !isDisabled.value) {
    fireWhenReachEnd()
    nextTick(() => {
      handleTableCellNavigateDown(columnIndex.value, props.rowIndex, scopeKey)
    })
  }
}

const handleLeft = () => {
  handleTableCellNavigateLeft(columnIndex.value, props.rowIndex, unref(columns).length, scopeKey)
}

const handleRight = () => {
  const reachedEnd = handleTableCellNavigateRight(columnIndex.value, props.rowIndex, unref(columns).length, scopeKey)
  if (reachedEnd && fireWhenReachEnd && !isDisabled.value) {
    fireWhenReachEnd()
  }
};

const handlePrev = () => {
  handleTableCellNavigateUp(columnIndex.value, props.rowIndex, scopeKey)
}

const handleDragover = () => {
  // 检查 columnMap 中是否存在该字段
  if (!columnMap.value[props.field]) return

  // 计算连续行范围
  const minRow = Math.min(columnMap.value[props.field].startRowIndex, props.rowIndex);
  const maxRow = Math.max(columnMap.value[props.field].startRowIndex, props.rowIndex);
  columnMap.value[props.field].selectedRows.clear()

  // 更新选中的行号
  for (let i = minRow; i <= maxRow; i++) {
    columnMap.value[props.field].selectedRows.add(i);
  }
}

const handleDragStart = () => {
  // 检查 columnMap 中是否存在该字段
  if (!columnMap.value[props.field]) return

  columnMap.value[props.field].startRowIndex = props.rowIndex
  columnMap.value[props.field].selectedRows.clear()
  columnMap.value[props.field].selectedRows.add(props.rowIndex)
}

const handleDragDrop = () => {
  // 检查 columnMap 中是否存在该字段
  if (!columnMap.value[props.field]) return

  const index = columnMap.value[props.field].startRowIndex
  if (index != null) {
    const toCopy = tableData.value[index]![props.field]
    columnMap.value[props.field].selectedRows.forEach((index: number) => {
      if (index !== columnMap.value[props.field].startRowIndex) {
        tableData.value[index]![props.field] = toCopy
      }
    })
    columnMap.value[props.field].selectedRows.clear()
    focusedCell.value = ''
  }
}

const columns = inject<Reactive<TableColumns<RowData>> | Ref<TableColumns<RowData>> | ComputedRef<TableColumns<RowData>>>('columns', reactive([]))
const columnMap = inject<Ref<KeyValuePair>>('column-map', ref({}))
const tableData = inject<Ref<RowData[]>>('table-data', ref([]))
const focusedCell = inject<Ref<string>>('focused-cell', ref(''))
const globalDisabled = inject<ComputedRef<boolean>>('global-disabled', computed(() => false))
const columnIndex = computed(() => flattenColumns(unref(columns)).findIndex(column => (column as TableBaseColumn).key === props.field))
const scopeKey = inject<string>('scope-key', '')
const fireWhenReachEnd = inject<() => void>('fire-when-reach-end')
</script>

<template>
  <div
    ref="frameRef"
    class="-my-[4px] -mx-2 h-8 relative"
  >
    <div
      v-if="isEdit"
      class="h-full flex items-center"
    >
      <NInput
        ref="inputRef"
        v-model:value="input"
        clearable
        :type="type"
        :disabled="isDisabled"
        :placeholder="placeholder"
        :rows="3"
        :class="{
          'fixed z-50 min-w-[720px] max-w-[720px] min-h-44': type === 'textarea'
        }"
        :style="{
          top: type === 'textarea' ? getFramePosition()?.top + 'px' : '',
          left: type === 'textarea' ? getFramePosition()?.left + 'px' : '',
        }"
        @keydown="handleKeydown"
        @blur="finishInput(true)"
        @focus="handleAfterFocused"
      />
    </div>
    <div
      v-else
      class="relative h-full group"
      :draggable="true"
      @dragover.prevent="handleDragover"
      @drop.prevent="handleDragDrop"
    >
      <div
        ref="divRef"
        tabindex="0"
        class="h-full cursor-pointer border py-[6px] px-2 rounded-0 transition-all flex items-center ring-primary-100"
        :class="{
          'text-neutral-400': !label && !rowData[field],
          'text-center': align === 'center',
          'border-primary-600 ring-2': isFocused,
          'hover:border-primary-600 hover:ring-2': !isDisabled,
          '!border-primary-600': columnMap[field]?.selectedRows?.has(rowIndex) || isFocused,
          'border-transparent': !columnMap[field]?.selectedRows?.has(rowIndex),
        }"
        :data-row-index="`${scopeKey ? scopeKey + '-' : ''}${rowIndex}`"
        :data-column-index="`${scopeKey ? scopeKey + '-' : ''}${columnIndex}`"
        @click="focusCell"
        @dblclick="startInput"
        @keydown="handleKeydownAfterFocused"
      >
        <NEllipsis :style="width ? `max-width: ${width}px` : ''">
          <span>{{ prefixString }}{{ label ? label : rowData[field] || placeholder || '请输入' }}</span>
        </NEllipsis>
        <NButton
          v-if="!isDisabled"
          size="small"
          type="primary"
          class="absolute -bottom-[2px] -right-[4px] z-10 h-2 w-2 p-0 rounded-none cursor-crosshair hidden group-hover:block"
          :draggable="true"
          @dragstart="handleDragStart"
        />
      </div>
    </div>
  </div>
</template>
