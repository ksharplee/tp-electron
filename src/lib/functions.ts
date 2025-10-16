import { useErrorStore } from '@/stores/app-error'
import { onClickOutside } from '@vueuse/core'
import type { DataTableBaseColumn, FormValidationError } from 'naive-ui'
import type {
  RowData,
  TableBaseColumn,
  TableColumn,
  TableColumnGroup,
  TableColumns,
} from 'naive-ui/es/data-table/src/interface'
import { type Component, computed, type ComputedRef, h, provide, reactive, ref, type Ref, unref, useTemplateRef, watchEffect } from 'vue'
import { RouterLink, type Router } from 'vue-router'

export const setErrorToStore = (err: { message: string; code: number }) => {
  const { setError } = useErrorStore()
  const error = {
    message: err.message,
    name: '接口调用失败',
    code: err.code,
  }
  setError(error)
}

export const mapToObject = (map: Map<string, string | RowData>) => {
  const obj: { [key: string]: string | RowData } = {}
  for (const [key, value] of map.entries()) {
    obj[key] = value
  }
  return obj
}

export const objectToMap = (obj: { [key: number | string]: string }) => {
  return new Map(Object.entries(obj))
}

export const arrayToMap = (array: CustomMenuOption[]) => {
  const map: Map<string, CustomMenuOption> = new Map()
  array.forEach((item) => {
    map.set(item.key as string, item)
  })
  return map
}

export const mapToArray = (map: Map<string, string>): CommonOption[] => {
  return Array.from(map, ([key, value]) => ({ label: value, value: key }))
}

export const getErrMsg = (array: FormValidationError[]) => {
  return array.map((subArr) => subArr.map((item) => item.message).join(',')).join(',')
}

export const setActiveRowBackgroundColor = (rowIndex: number, toggle: boolean) => {
  const selector = `[data-row-index="${rowIndex}"]`
  const trElement = document.querySelector(selector)
  if (trElement) {
    if (toggle) {
      trElement.classList.add('with-bg-primary')
    } else {
      trElement.classList.remove('with-bg-primary')
    }
  }
}

export const handleTableCellNavigateLeft = (
  startColumnIndex: number,
  startRowIndex: number,
  columnLength: number,
  scopeKey?: string,
) => {
  let index = startColumnIndex - 1
  let rowIndex = startRowIndex
  while (index > 0) {
    const selector = `[data-row-index="${scopeKey ? scopeKey + '-' : ''}${rowIndex}"][data-column-index="${scopeKey ? scopeKey + '-' : ''}${index}"]`

    const divElement = document.querySelector(selector)
    if (divElement) {
      // 创建并触发 click 事件
      const clickEvent = new Event('click', {
        bubbles: true, // 允许事件冒泡
        cancelable: true, // 允许事件取消
      })
      divElement.dispatchEvent(clickEvent)
      return
    }
    index--
  }
  // 2. 当前行没有更多有效元素，尝试跳转到下一行
  rowIndex--
  index = columnLength - 1 // 从最后一列开始

  // 3. 查找下一行的第一个有效元素
  while (index > 0) {
    const previousRowSelector = `[data-row-index="${scopeKey ? scopeKey + '-' : ''}${rowIndex}"][data-column-index="${scopeKey ? scopeKey + '-' : ''}${index}"]`
    const nextRowElement = document.querySelector(previousRowSelector)
    if (nextRowElement) {
      // 创建并触发 click 事件
      const clickEvent = new Event('click', {
        bubbles: true,
        cancelable: true,
      })
      nextRowElement.dispatchEvent(clickEvent)
      return
    }
    index--
  }

  // 4. 可选：处理到达表格末尾的情况
  // console.log('已到达表格开头');
}

export const handleTableCellNavigateRight = (
  startColumnIndex: number,
  startRowIndex: number,
  columnLength: number,
  scopeKey?: string,
): boolean | undefined => {
  let index = startColumnIndex + 1
  let rowIndex = startRowIndex

  // 1. 查找当前行的下一个有效元素
  while (index < columnLength) {
    const selector = `[data-row-index="${scopeKey ? scopeKey + '-' : ''}${rowIndex}"][data-column-index="${scopeKey ? scopeKey + '-' : ''}${index}"]`
    const divElement = document.querySelector(selector)
    if (divElement) {
      // 创建并触发 click 事件
      const clickEvent = new Event('click', {
        bubbles: true,
        cancelable: true,
      })
      divElement.dispatchEvent(clickEvent)
      return
    }
    index++
  }

  // 2. 当前行没有更多有效元素，尝试跳转到下一行
  rowIndex++
  index = 0 // 从第一列开始

  // 3. 查找下一行的第一个有效元素
  while (index < columnLength) {
    const nextRowSelector = `[data-row-index="${scopeKey ? scopeKey + '-' : ''}${rowIndex}"][data-column-index="${scopeKey ? scopeKey + '-' : ''}${index}"]`
    const nextRowElement = document.querySelector(nextRowSelector)
    if (nextRowElement) {
      // 创建并触发 click 事件
      const clickEvent = new Event('click', {
        bubbles: true,
        cancelable: true,
      })
      nextRowElement.dispatchEvent(clickEvent)
      return
    }
    index++
  }

  // 4. 可选：处理到达表格末尾的情况
  console.log('已到达表格末尾')
  return true
}

export const handleTableCellNavigateUp = (
  startColumnIndex: number,
  startRowIndex: number,
  scopeKey?: string,
) => {
  const selector = `[data-row-index="${scopeKey ? scopeKey + '-' : ''}${startRowIndex - 1}"][data-column-index="${scopeKey ? scopeKey + '-' : ''}${startColumnIndex}"]`
  const divElement = document.querySelector(selector)

  if (divElement) {
    // 创建并触发 click 事件
    const clickEvent = new Event('click', {
      bubbles: true, // 允许事件冒泡
      cancelable: true, // 允许事件取消
    })
    divElement.dispatchEvent(clickEvent)
  }
}

export const handleTableCellNavigateDown = (
  startColumnIndex: number,
  startRowIndex: number,
  scopeKey?: string,
): boolean | undefined => {
  const selector = `[data-row-index="${scopeKey ? scopeKey + '-' : ''}${startRowIndex + 1}"][data-column-index="${scopeKey ? scopeKey + '-' : ''}${startColumnIndex}"]`
  const divElement = document.querySelector(selector)

  if (divElement) {
    // 创建并触发 click 事件
    const clickEvent = new Event('click', {
      bubbles: true, // 允许事件冒泡
      cancelable: true, // 允许事件取消
    })
    divElement.dispatchEvent(clickEvent)
  } else {
    return true
  }
}

export const flattenColumns = (columns: TableColumn[] | TableColumnGroup[]) => {
  const ret: TableColumn[] = []
  columns.forEach((column) => {
    if ((column as TableColumnGroup).children && (column as TableColumnGroup).children.length) {
      ;(column as TableColumnGroup).children.forEach((childColumn) => {
        if (
          (childColumn as TableColumnGroup).children &&
          (childColumn as TableColumnGroup).children.length
        ) {
          ;(childColumn as TableColumnGroup).children.forEach((deepChildColumn) =>
            ret.push(deepChildColumn),
          )
        } else {
          ret.push(childColumn)
        }
      })
    } else {
      ret.push(column)
    }
  })
  return ret
}

export const getNode = (node: TreeNode): (number | string)[] => {
  if (node.id && node.id !== '0') {
    return [node.id]
  }
  return []
}

export const getTreeKeys = (tree: TreeNode) => {
  let result: (number | string)[] = getNode(tree)
  if (tree.children) {
    for (const child of tree.children) {
      result = result.concat(getTreeKeys(child))
    }
  }
  return result
}

export const calculateTableWidth = <T>(columns: TableColumns<T>) => {
  const total = columns.reduce((acc, item) => {
    if ((item as TableColumnGroup).children && (item as TableColumnGroup).children.length) {
      return (
        acc +
        (item as TableColumnGroup).children.reduce(
          (ac, subitem) => ac + (subitem.width ? +subitem.width : 0),
          0,
        ) +
        +(item.width || 0)
      )
    }
    return acc + +(item.width || 0)
  }, 0)
  return total
}

export const resetFilters = <T>(columns: TableColumn<T>[] | undefined) => {
  columns?.forEach((column: TableColumn<T>) => {
    if ((column as DataTableBaseColumn).filterOptionValue)
      (column as DataTableBaseColumn).filterOptionValue = null
    if ((column as DataTableBaseColumn).filterOptionValues)
      (column as DataTableBaseColumn).filterOptionValues = null
    if ((column as TableColumnGroup).children) {
      ;(column as TableColumnGroup).children.forEach((item) => {
        item.filterOptionValues = null
        item.filterOptionValue = null
      })
    }
  })
}


export const useTableCellProvider = (
  columns:
    | TableColumn<RowData>[]
    | Ref<TableColumn<RowData>[]>
    | ComputedRef<TableColumn<RowData>[]>,
  tableData: Ref<RowData[]>,
  disabled?: ComputedRef<boolean>,
  scopeKey?: string,
  fireWhenReachEnd?: () => void,
) => {
  const tableRef = useTemplateRef<HTMLElement>('tableRef')
  const focusedCell = ref('')

  // 新增：结构化的聚焦单元格信息
  const focusedCellInfo = reactive({
    rowIndex: null as number | null,
    columnIndex: null as number | null,
    columnKey: null as string | null,
  })

  // 使用 ref 存储 columnMap，避免响应式引用丢失
  const columnMapData = ref<
    Record<string, { startRowIndex: number | null; selectedRows: Set<number> }>
  >({})

  // 监听 columns 变化，但保持已有列的状态
  watchEffect(() => {
    const currentColumns = unref(columns)
    const newColumnMap: Record<
      string,
      { startRowIndex: number | null; selectedRows: Set<number> }
    > = {}

    currentColumns.forEach(column => {
      if (
        (column as TableColumnGroup).children &&
        (column as TableColumnGroup).children.length
      ) {
        ;(column as TableColumnGroup).children.forEach(childColumn => {
          if (
            (childColumn as TableColumnGroup).children &&
            (childColumn as TableColumnGroup).children.length
          ) {
            // 三级表头
            ;(childColumn as TableColumnGroup).children.forEach(
              deepChildColumn => {
                const key = (deepChildColumn as TableBaseColumn).key
                if (key) {
                  // 如果列已存在，保持其状态；否则创建新状态
                  if (columnMapData.value[key]) {
                    newColumnMap[key] = columnMapData.value[key]
                  } else {
                    newColumnMap[key] = {
                      startRowIndex: null,
                      selectedRows: reactive(new Set<number>()),
                    }
                  }
                }
              },
            )
          } else {
            const key = (childColumn as TableBaseColumn).key
            if (key) {
              // 如果列已存在，保持其状态；否则创建新状态
              if (columnMapData.value[key]) {
                newColumnMap[key] = columnMapData.value[key]
              } else {
                newColumnMap[key] = {
                  startRowIndex: null,
                  selectedRows: reactive(new Set<number>()),
                }
              }
            }
          }
        })
      } else {
        const key = (column as TableBaseColumn).key
        if (key) {
          // 如果列已存在，保持其状态；否则创建新状态
          if (columnMapData.value[key]) {
            newColumnMap[key] = columnMapData.value[key]
          } else {
            newColumnMap[key] = {
              startRowIndex: null,
              selectedRows: reactive(new Set<number>()),
            }
          }
        }
      }
    })

    // 更新 columnMapData，但保持已有列的引用
    columnMapData.value = newColumnMap
  })

  // 创建一个计算属性来包装 columns，确保子组件能正确访问
  const reactiveColumns = computed(() =>
    unref(columns).reduce((acc, column) => {
      if ((column as TableColumnGroup).children) {
        // flatten column group
        return acc.concat((column as TableColumnGroup).children)
      }
      acc.push(column)
      return acc
    }, [] as TableColumn[]),
  )

  // 新增：处理单元格聚焦的函数
  const handleCellFocus = (
    rowIndex: number,
    columnIndex: number,
    columnKey: string,
  ) => {
    focusedCell.value = `${rowIndex}-${columnIndex}`
    focusedCellInfo.rowIndex = rowIndex
    focusedCellInfo.columnIndex = columnIndex
    focusedCellInfo.columnKey = columnKey
  }

  provide('columns', reactiveColumns)
  provide('column-map', columnMapData)
  provide('table-data', tableData)
  provide('focused-cell', focusedCell)
  provide('focused-cell-info', focusedCellInfo)
  provide('handle-cell-focus', handleCellFocus)
  provide('fire-when-reach-end', fireWhenReachEnd)
  onClickOutside(tableRef, event => {
    focusedCell.value = ''
    focusedCellInfo.rowIndex = null
    focusedCellInfo.columnIndex = null
    focusedCellInfo.columnKey = null
    for (const key in columnMapData.value) {
      if (Object.prototype.hasOwnProperty.call(columnMapData.value, key)) {
        const element = columnMapData.value[key]
        if (element) {
          element.selectedRows.clear()
          element.startRowIndex = null
        }
      }
    }
  })
  provide('scope-key', scopeKey)
  provide('global-disabled', disabled)

  return {
    tableRef,
    focusedCell,
    focusedCellInfo,
    columnMap: columnMapData,
    handleCellFocus,
  }
}
