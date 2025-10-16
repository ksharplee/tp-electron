import {
  NEllipsis,
  NFlex,
  NImageGroup,
  type EllipsisProps,
  type InputProps,
} from 'naive-ui'
import type {
  FilterOption,
  FilterOptionValue,
  RowData,
  TableBaseColumn,
  TableColumn,
  TableColumnGroup,
  TableSelectionColumn,
} from 'naive-ui/es/data-table/src/interface'
import {
  h,
  type ComponentCustomProps,
  type ComputedRef,
  type DefineComponent,
  type Reactive,
  type VNode,
  type VNodeChild,
  type VNodeProps,
} from 'vue'
import {
  IconDateEdit,
  IconEdit,
  IconEditSquare,
  IconFilterActive,
  IconNumberEdit,
  IconPopupEdit,
  IconScopeTree,
  IconSortActive,
  IconTextEdit,
  IconTree,
  IconUpload,
} from '@/components/icons/index'
import { NCheckbox } from 'naive-ui'
import type { Key } from 'naive-ui/es/cascader/src/interface'
import IconSelectionEdit from '@/components/icons/IconSelectionEdit.vue'
import { resetFilters } from './functions'
// import TableCellTextEdit from '@/components/TableCellTextEdit.vue'
import TableExtraFilter from '@/components/TableExtraFilter.vue'
import TableFilter from '@/components/TableFilter.vue'
import TableCellTextEdit from '@/components/TableCellTextEdit.vue'

export const createSelectionColumn = <T extends RowData>(argument?: {
  multiple?: boolean
  isDisabled?: (rowData: T) => boolean
}): TableSelectionColumn<T> => {
  return {
    type: 'selection',
    width: 40,
    minWidth: 40,
    fixed: 'left',
    resizable: true,
    disabled: rowData =>
      argument?.isDisabled ? argument?.isDisabled(rowData) : false,
    multiple: argument?.multiple !== undefined ? argument.multiple : true,
  }
}

export const createSortColumn = <T extends RowData>(argument?: {
  key?: string
  resizable?: boolean
  pageNum?: ComputedRef<number>
  pageSize?: ComputedRef<number>
  width?: number
  fixed?: boolean
}): TableBaseColumn<T> => {
  return {
    title: '序号',
    fixed:
      !argument || argument?.fixed === undefined || argument.fixed
        ? 'left'
        : undefined,
    ellipsis: { tooltip: true },
    width: argument?.width ?? 60,
    minWidth: argument?.width ?? 60,
    resizable: argument?.resizable === undefined ? true : argument?.resizable,
    align: 'left',
    key: 'sort',
    render: (rowData: T, rowIndex: number) => {
      if (argument?.key) return (rowData as RowData)[argument?.key]
      return (
        ((argument?.pageNum?.value || 1) - 1) *
          (argument?.pageSize?.value || import.meta.env.VITE_APP_PAGESIZE) +
        rowIndex +
        1
      )
    },
  }
}

/**
 * @description 用来生成可过滤的表格列，如果没有传入filterOptions, 需要在表格数据加载完成后调用resetTableColumnFilterOptions函数手动生成
 * @date 2025-24-06
 * @template T
 * @param {{
 *   columns: ComputedRef<Reactive<TableColumn<T>[]>>
 *   column: TableBaseColumn<T>
 *   filterOptions?: FilterOption[]
 *   extra?: boolean
 *   extraData?: ComputedRef<T[]>
 *   customFilter?: (value: unknown, row: T) => boolean
 * }} argument
 * @returns {*}  {TableColumn<T>}
 */
export const createFilterColumnAdvanced = <T extends RowData>(argument: {
  columns: ComputedRef<Reactive<TableColumn<T>[]>>
  column: TableBaseColumn<T>
  filterOptions?: FilterOption[]
  extraData?: ComputedRef<T[]>
  customFilter?: (value: unknown, row: T) => boolean
}): TableColumn<T> => {
  const { column, columns, filterOptions, extraData, customFilter } = argument
  return {
    ...column,
    width: +(column.width || 0) + 30,
    filterOptions: filterOptions || [],
    filterOptionValue: null,
    filterOptionValues: null,
    sorter: false,
    filter: customFilter
      ? (value: unknown, row: T) => customFilter(value, row)
      : (value: unknown, row: T) => {
          return value === `${(row as RowData)[column.key]}`
        },
    renderFilterMenu: (actions: { hide: () => void }): VNodeChild => {
      const columnIndex = columns.value.findIndex(
        item => (item as TableBaseColumn).key === column.key,
      )
      if (extraData && extraData.value.length) {
        return h('div', [
          h(TableExtraFilter, {
            column: columns.value[columnIndex] as TableBaseColumn,
            hide: actions.hide,
            data: extraData?.value || [],
          }),
          h(TableFilter, {
            column: columns.value[columnIndex] as TableBaseColumn,
            hide: actions.hide,
            ['onUpdate:reset-all']: () => {
              resetFilters(columns.value)
            },
          }),
        ])
      }
      return h(TableFilter, {
        column: columns.value[columnIndex] as TableBaseColumn,
        hide: actions.hide,
        ['onUpdate:reset-all']: () => {
          resetFilters(columns.value)
        },
      })
    },
  } as TableColumn<T>
}

/**
 * @description
 * @date 2024-31-12
 * @template T
 * @param {{
 *   column: TableBaseColumn<T>
 *   filterKey: string
 *   filterOptions?: FilterOption[]
 *   renderFilterColumn: () => TableColumn<T>
 *   resetColumns: () => Reactive<TableColumn<T>[]>
 *   extra?: boolean
 *   extraData?: T[]
 * }} argument
 * @returns {*}  {TableBaseColumn<T>}
 */
export const createFilterColumn = <T extends RowData>(argument: {
  column: Reactive<TableBaseColumn<T>>
  filterKey: string
  filterOptions?: FilterOption[]
  renderFilterColumn: () => Reactive<TableColumn<T>>
  resetColumns: () => Reactive<TableColumn<T>[]>
  extra?: boolean
  extraData?: ComputedRef<T[]>
  customFilter?: (value: unknown, row: T) => boolean
}): TableBaseColumn<T> => {
  argument.column.filterOptions = argument.filterOptions || []
  argument.column.filterOptionValue = null
  argument.column.filterOptionValues = null
  argument.column.sorter = false
  argument.column.filter = argument.customFilter
    ? (value: unknown, row: T) => !!argument.customFilter?.(value, row)
    : (value: unknown, row: T) => {
        // console.log(' value:', value)
        return value === `${(row as RowData)[argument.filterKey]}`
      }
  // 筛选按钮会占据30宽度, +30
  argument.column.width =
    (argument.column.width ? +argument.column.width : 125) + 30
  argument.column.renderFilterMenu = (actions: {
    hide: () => void
  }): VNodeChild => {
    if (argument.extra) {
      return h('div', [
        h(TableExtraFilter, {
          column: argument.renderFilterColumn() as TableBaseColumn,
          hide: actions.hide,
          data: argument.extraData?.value || [],
        }),
        h(TableFilter, {
          column: argument.renderFilterColumn() as TableBaseColumn,
          hide: actions.hide,
          ['onUpdate:reset-all']: () => {
            resetFilters(argument.resetColumns())
          },
        }),
      ])
    }
    return h(TableFilter, {
      column: argument.renderFilterColumn() as TableBaseColumn,
      hide: actions.hide,
      ['onUpdate:reset-all']: () => {
        resetFilters(argument.resetColumns())
      },
    })
  }
  return argument.column
}

// export const createImageColumn = <T extends RowData>({
//   title,
//   key,
//   width = 120,
//   resizable = true,
//   align = 'left',
// }: {
//   title: string
//   key: string
//   width?: number
//   resizable?: boolean
//   align?: 'center' | 'left' | 'right'
// }): TableBaseColumn<T> => {
//   return {
//     width,
//     minWidth: width,
//     key,
//     resizable,
//     align,
//     title,
//     render: (rowData: T) => {
//       if (rowData[key]) {
//         return h(
//           NImageGroup,
//           { previewDisabled: !rowData[key], showToolbarTooltip: true },
//           {
//             default: () => {
//               return h(ImgPreviewGallery, { list: rowData[key] })
//             },
//           },
//         )
//       } else {
//         return ''
//       }
//     },
//   }
// }

export const createNormalColumn = <T extends RowData>(argument: {
  title: string
  key: string
  sort?: boolean
  toolTip?: boolean
  sortPrecedence?: number
  bgClass?: string
  width?: number
  dense?: boolean
  resizable?: boolean
  cellProps?: (rowData: object, rowIndex: number) => object
  // 列宽度基于表格标题字数及放大缩小基数
  factor?: number
  fixed?: 'left' | 'right'
  align?: 'center' | 'left' | 'right'
  conditionalRender?: (
    rowData: T,
    vNode: VNode,
    rowIndex?: number,
  ) => VNode | string
}): TableBaseColumn<T> => {
  const width =
    argument.title.length * 24 * (argument.factor ?? 1) +
    (argument.sort === undefined || argument.sort ? 40 : 24)
  return {
    title: () =>
      h(
        'div',
        {
          class: `${argument.bgClass ? argument.bgClass + ' -mx-2 px-2' : ''}`,
        },
        { default: () => argument.title },
      ),
    width: width,
    minWidth: width,
    align: argument.align,
    cellProps: argument.cellProps,
    resizable: argument.resizable === undefined ? true : argument.resizable,
    fixed: argument.fixed,
    ellipsis: argument.dense ? undefined : { tooltip: true },
    key: argument.key,
    defaultSortOrder: false,
    sorter: argument.dense
      ? undefined
      : argument.sort === undefined || argument.sort
        ? {
            compare: (a, b) =>
              typeof a[argument.key] === 'number'
                ? a[argument.key] - b[argument.key]
                : a[argument.key]?.localeCompare(b[argument.key]),
            multiple: argument.sortPrecedence || 1,
          }
        : undefined,
    render: (rowData: T, rowIndex: number) => {
      const vNode = argument.dense
        ? h(
            NEllipsis,
            {
              style: `max-width: ${width - 24}px`,
              class: argument.align === 'center' ? 'mx-auto' : '',
            },
            { default: () => (rowData as RowData)[argument.key] },
          )
        : (rowData as RowData)[argument.key]
      return argument.conditionalRender
        ? argument.conditionalRender(rowData, vNode, rowIndex)
        : vNode
    },
  }
}

/**
 * 创建固定汉字宽度的列，默认显示省略号不换行
 * @param argument 配置参数
 * @returns TableBaseColumn
 */
export const createFixedWidthColumn = <T extends RowData>(argument: {
  title: string
  key: string
  // 汉字数量，如4表示4个汉字的宽度
  charCount: number
  sort?: boolean
  sortPrecedence?: number
  bgClass?: string
  dense?: boolean
  resizable?: boolean
  fixed?: 'left' | 'right'
  align?: 'center' | 'left' | 'right'
  conditionalRender?: (
    rowData: T,
    vNode: VNode,
    rowIndex?: number,
  ) => VNode | string
  // 是否启用表头换行，默认启用
  titleWrap?: boolean
  // 表头行高，当启用换行时使用
  titleLineHeight?: number
}): TableBaseColumn<T> => {
  // 计算宽度：每个汉字约18px（确保能容纳完整汉字），加上排序按钮等额外空间
  const baseWidth = argument.charCount * 18
  const extraWidth = argument.sort === undefined || argument.sort ? 24 : 12
  const totalWidth = baseWidth + extraWidth

  // 默认启用换行，除非明确设置为false
  const shouldWrap = argument.titleWrap !== false

  return {
    title: () =>
      h(
        'div',
        {
          class: `${argument.bgClass ? argument.bgClass + ' -mx-2 px-2' : ''} ${argument.dense ? '-my-2' : ''}`,
          style: shouldWrap
            ? {
                'word-break': 'break-all',
                'white-space': 'normal',
                'line-height': `${argument.titleLineHeight || 1.2}em`,
                'min-height': `${argument.titleLineHeight || 1.2}em`,
                'overflow-wrap': 'break-word',
                hyphens: 'auto',
                '--char-count': argument.charCount.toString(),
                '--base-width': `${baseWidth}px`,
              }
            : undefined,
        },
        { default: () => argument.title },
      ),
    width: totalWidth,
    minWidth: totalWidth,
    align: argument.align,
    resizable: argument.resizable === undefined ? true : argument.resizable,
    fixed: argument.fixed,
    ellipsis: argument.dense ? undefined : { tooltip: true },
    key: argument.key,
    defaultSortOrder: false,
    sorter: argument.dense
      ? undefined
      : argument.sort === undefined || argument.sort
        ? {
            compare: (a, b) =>
              typeof a[argument.key] === 'number'
                ? a[argument.key] - b[argument.key]
                : a[argument.key]?.localeCompare(b[argument.key]),
            multiple: argument.sortPrecedence || 1,
          }
        : undefined,
    render: (rowData: T, rowIndex: number) => {
      const vNode = argument.dense
        ? h(
            NEllipsis,
            {
              style: `max-width: ${totalWidth - 24}px`,
              class: argument.align === 'center' ? 'mx-auto' : '',
            },
            { default: () => (rowData as RowData)[argument.key] },
          )
        : (rowData as RowData)[argument.key]
      return argument.conditionalRender
        ? argument.conditionalRender(rowData, vNode, rowIndex)
        : vNode
    },
  }
}

export const createFixedWidthColumnWithoutEllipsis = <
  T extends RowData,
>(argument: {
  title: string
  key: string
  // 汉字数量，如4表示4个汉字的宽度
  charCount: number
  sort?: boolean
  sortPrecedence?: number
  bgClass?: string
  dense?: boolean
  resizable?: boolean
  fixed?: 'left' | 'right'
  align?: 'center' | 'left' | 'right'
  conditionalRender?: (
    rowData: T,
    vNode: VNode,
    rowIndex?: number,
  ) => VNode | string
  // 是否启用表头换行，默认启用
  titleWrap?: boolean
  // 表头行高，当启用换行时使用
  titleLineHeight?: number
}): TableBaseColumn<T> => {
  const column = createFixedWidthColumn(argument)
  return {
    ...column,
    ellipsis: argument.dense
      ? undefined
      : ({ tooltip: false } as unknown as EllipsisProps),
  }
}

export const createNormalColumnWithoutEllipsis = <T extends RowData>(argument: {
  title: string
  key: string
  sort?: boolean
  toolTip?: boolean
  sortPrecedence?: number
  bgClass?: string
  width?: number
  factor?: number
  dense?: boolean
  resizable?: boolean
  rowSpan?: (rowData: T, rowIndex: number) => number
  colSpan?: (rowData: T, rowIndex: number) => number
  fixed?: 'left' | 'right'
  align?: 'center' | 'left' | 'right'
  conditionalRender?: (
    rowData: T,
    vNode: VNode,
    rowIndex?: number,
  ) => VNode | string
}): TableBaseColumn<T> => {
  const column = createNormalColumn(argument)
  return {
    ...column,
    ellipsis: argument.dense
      ? undefined
      : ({ tooltip: false } as unknown as EllipsisProps),
    colSpan: argument.colSpan,
  }
}

// export const createPopupColumn = <T extends RowData>(argument: {
//   title: string
//   key: string
//   bgClass?: string
//   width?: number
//   dense?: boolean
//   disabled?: boolean | ((rowData: T) => boolean)
//   sortPrecedence?: number
//   align?: 'left' | 'center' | 'right'
//   onClick?: (rowData: T, rowIndex?: number) => void
// }): TableBaseColumn<T> => {
//   const column = createNormalColumn(argument)
//   return {
//     ...column,
//     width: column.width ? +(column.width || 0) + 16 : column.width,
//     ellipsis: undefined,
//     render(rowData, rowIndex) {
//       return h(PopupInput, {
//         value: rowData[argument.key],
//         data: rowData,
//         rowIndex,
//         disabled:
//           typeof argument.disabled === 'function'
//             ? argument.disabled(rowData)
//             : argument.disabled,
//         onClick: argument.onClick as (
//           rowData: RowData,
//           rowIndex?: number,
//         ) => void,
//       })
//     },
//   }
// }

export const createChildColumn = <T extends RowData>(argument: {
  title: string
  key: string
  bgClass?: string
  width?: number
  sort?: boolean
  sortPrecedence?: number
  align?: 'left' | 'center' | 'right'
}): TableBaseColumn<T> => {
  return {
    ...createNormalColumn(argument),
    render: (rowData: ObjectType) => {
      return h(
        NEllipsis,
        {
          style: `max-width: ${(argument.width || 120) - 24}px`,
        },
        { default: () => rowData[argument.key] },
      )
    },
  }
}

export const createGroupColumn = <T extends RowData>(argument: {
  title: string
  key: string
  bgClass?: string
  align?: 'left' | 'center' | 'right'
  fixed?: 'left' | 'right'
  children?: TableBaseColumn<T>[]
}): TableColumnGroup<T> => {
  const column = createNormalColumn({
    ...argument,
    align: 'center',
  })
  return (
    argument.children?.length
      ? {
          ...column,
          children: argument.children || [],
        }
      : column
  ) as TableColumnGroup<T>
}

export interface TableColumnCreatorProps extends TableBaseColumn {
  factor?: number
  width?: number
  bgClass?: string
  dense?: boolean
  showEditIcon?: boolean
  title: string
  key: string
}

export const createTableCellTextEditColumn = <T extends RowData>(
  column: TableColumnCreatorProps,
  component?: Partial<TableCellTextProps>,
): TableBaseColumn<T> & { titleString?: string } => {
  return {
    ...createNormalColumnWithoutEllipsis({ ...column, dense: true }),
    title: () =>
      h(
        NFlex,
        {
          class: `${column.bgClass ? column.bgClass + ' -mx-2 px-2' : ''} ${column.dense ? '-my-2' : ''}`,
          align: 'center',
          size: 'small',
          wrap: false,
          justify:
            !column.align || column.align === 'left'
              ? 'start'
              : column.align === 'right'
                ? 'end'
                : 'center',
        },
        {
          default: () => {
            const elements = [h('span', null, { default: () => column.title })]
            // 根据 showEditIcon 参数决定是否显示编辑图标，默认为 true
            if (column.showEditIcon !== false) {
              elements.push(h(IconTextEdit, { size: 14 }))
            }
            return elements
          },
        },
      ),
    titleString: column.title,
    render: (rowData: T, rowIndex: number) => {
      return h(TableCellTextEdit, {
        ...component,
        field: column.key,
        rowIndex,
        rowData,
        width: column.width,
      })
    },
  }
}

// export const createTableCellNumberEditColumn = <T extends RowData>(
//   column: TableColumnCreatorProps,
//   component?: Partial<TableCellNumberProps>,
// ): TableBaseColumn<T> & { titleString?: string } => {
//   return {
//     ...createNormalColumnWithoutEllipsis({ ...column, dense: true }),
//     title: () =>
//       h(
//         NFlex,
//         {
//           class: `${column.bgClass ? column.bgClass + ' -mx-2 px-2' : ''} ${column.dense ? '-my-2' : ''}`,
//           align: 'center',
//           size: 'small',
//           wrap: false,
//           justify:
//             !column.align || column.align === 'left'
//               ? 'start'
//               : column.align === 'right'
//                 ? 'end'
//                 : 'center',
//         },
//         {
//           default: () => {
//             const elements = [h('span', null, { default: () => column.title })]
//             // 根据 showEditIcon 参数决定是否显示编辑图标，默认为 true
//             if (column.showEditIcon !== false) {
//               elements.push(h(IconNumberEdit, { size: 14 }))
//             }
//             return elements
//           },
//         },
//       ),
//     titleString: column.title,
//     render: (rowData: T, rowIndex: number) => {
//       return h(TableCellNumberEdit, {
//         ...component,
//         field: column.key,
//         rowIndex,
//         rowData,
//       })
//     },
//   }
// }

// export const createTableCellSelectionEditColumn = <T extends RowData>(
//   column: TableColumnCreatorProps,
//   component?: TableCellSelectionProps,
// ): TableBaseColumn<T> & { titleString?: string } => {
//   return {
//     ...createNormalColumnWithoutEllipsis({ ...column, dense: true }),
//     title: () =>
//       h(
//         NFlex,
//         {
//           class: `${column.bgClass ? column.bgClass + ' -mx-2 px-2' : ''} ${column.dense ? '-my-2' : ''}`,
//           align: 'center',
//           size: 'small',
//           wrap: false,
//           justify:
//             !column.align || column.align === 'left'
//               ? 'start'
//               : column.align === 'right'
//                 ? 'end'
//                 : 'center',
//         },
//         {
//           default: () => {
//             const elements = [h('span', null, { default: () => column.title })]
//             // 根据 showEditIcon 参数决定是否显示编辑图标，默认为 true
//             if (column.showEditIcon !== false) {
//               elements.push(h(IconSelectionEdit, { size: 14 }))
//             }
//             return elements
//           },
//         },
//       ),
//     titleString: column.title,
//     render: (rowData: T, rowIndex: number) => {
//       return h(TableCellSelectionEdit, {
//         ...component,
//         square: true,
//         // 以下三个属性此处必传
//         mapped: component?.mapped ? component.mapped : column.key,
//         rowIndex,
//         rowData,
//       })
//     },
//   }
// }

/**
 * 创建带有异步数据加载功能的表格单元格选择编辑列
 * 专门用于处理 normalOptionFn 异步数据加载的场景
 * @param column 列配置
 * @param normalOptionFn 异步数据加载函数
 * @param component 其他组件配置
 * @returns TableBaseColumn
 */
// export const createTableCellSelectionEditWithAsyncColumn = <T extends RowData>(
//   column: TableColumnCreatorProps,
//   normalOptionFn: (rowData: RowData) => Promise<RowData[]>,
//   component?: Omit<TableCellSelectionProps, 'store'> & {
//     labelField?: string
//     valueField?: string
//   },
// ): TableBaseColumn<T> & { titleString?: string } => {
//   // 参考 useStorePlainStructure 实现简化的 store
//   const createAsyncStore = (currentRowData: RowData): FormCommonStore => {
//     const initialSearchData = {
//       current: 0,
//       size: 50,
//       records: [],
//       total: 0,
//       pages: 1,
//     }

//     const searchedData: Ref<PagedResponse<RowData>> = ref({
//       ...initialSearchData,
//     })

//     const loadFussyData = async (query: PagedRequestQuery) => {
//       try {
//         // 调用 normalOptionFn 获取数据
//         const data = await normalOptionFn(currentRowData)

//         // 如果有搜索关键词，进行客户端过滤
//         let filteredData = data || []
//         if (query.keyword) {
//           const keyword = query.keyword.toLowerCase()
//           filteredData = filteredData.filter((item: RowData) => {
//             // 搜索 name 或 code 字段
//             const name = item[component?.labelField || 'name']
//             const code = item[component?.valueField || 'id']
//             return (
//               (name && String(name).toLowerCase().includes(keyword)) ||
//               (code && String(code).toLowerCase().includes(keyword))
//             )
//           })
//         }

//         // 分页处理
//         const pageSize = query.pageSize || 50
//         const pageNum = query.pageNum || 1
//         const startIndex = (pageNum - 1) * pageSize
//         const endIndex = startIndex + pageSize
//         const pagedData = filteredData.slice(startIndex, endIndex)

//         // 更新搜索数据
//         if (pageNum === 1) {
//           // 新搜索，重置数据
//           searchedData.value = {
//             current: pageNum,
//             size: pageSize,
//             records: pagedData,
//             total: filteredData.length,
//             pages: Math.ceil(filteredData.length / pageSize),
//           }
//         } else {
//           // 分页加载，追加数据
//           searchedData.value.current = pageNum
//           searchedData.value.records = searchedData.value.records.concat(pagedData)
//         }

//         return Promise.resolve(searchedData.value)
//       } catch (error) {
//         console.error('loadFussyData 执行失败:', error)
//         searchedData.value = { ...initialSearchData }
//         return Promise.reject(error)
//       }
//     }

//     const clearFussyData = () => {
//       searchedData.value = { ...initialSearchData }
//     }

//     return {
//       loadFussyData,
//       clearFussyData,
//       searchedData,
//       // 添加 $state 属性以兼容 SelectionWithStore 组件
//       // $state 需要是一个响应式对象，直接引用 searchedData
//       get $state() {
//         return {
//           searchedData: searchedData.value
//         }
//       }
//     } as FormCommonStore
//   }

//   return {
//     ...createNormalColumnWithoutEllipsis({ ...column, dense: true }),
//     title: () =>
//       h(
//         NFlex,
//         {
//           class: `${column.bgClass ? column.bgClass + ' -mx-2 px-2' : ''} ${column.dense ? '-my-2' : ''}`,
//           align: 'center',
//           size: 'small',
//           wrap: false,
//           justify:
//             !column.align || column.align === 'left'
//               ? 'start'
//               : column.align === 'right'
//                 ? 'end'
//                 : 'center',
//         },
//         {
//           default: () => {
//             const elements = [h('span', null, { default: () => column.title })]
//             // 根据 showEditIcon 参数决定是否显示编辑图标，默认为 true
//             if (column.showEditIcon !== false) {
//               elements.push(h(IconSelectionEdit, { size: 14 }))
//             }
//             return elements
//           },
//         },
//       ),
//     titleString: column.title,
//     render: (rowData: T, rowIndex: number) => {
//       return h(TableCellSelectionEdit, {
//         ...component,
//         labelField: component?.labelField || 'name',
//         valueField: component?.valueField || 'id',
//         store: createAsyncStore(rowData),
//         square: true,
//         // 以下三个属性此处必传
//         mapped: component?.mapped ? component.mapped : column.key,
//         rowIndex,
//         rowData,
//       })
//     },
//   }
// }

// export const createTableCellDateTimePickerEditColumn = <T extends RowData>(
//   column: TableColumnCreatorProps,
//   component?: TableCellDateTimePickerProps,
// ): TableBaseColumn<T> & { titleString?: string } => {
//   return {
//     ...createNormalColumnWithoutEllipsis({ ...column, dense: true }),
//     title: () =>
//       h(
//         NFlex,
//         {
//           class: `${column.bgClass ? column.bgClass + ' -mx-2 px-2' : ''} ${column.dense ? '-my-2' : ''}`,
//           align: 'center',
//           size: 'small',
//           wrap: false,
//           justify:
//             !column.align || column.align === 'left'
//               ? 'start'
//               : column.align === 'right'
//                 ? 'end'
//                 : 'center',
//         },
//         {
//           default: () => {
//             const elements = [h('span', null, { default: () => column.title })]
//             // 根据 showEditIcon 参数决定是否显示编辑图标，默认为 true
//             if (column.showEditIcon !== false) {
//               elements.push(h(IconDateEdit, { size: 16 }))
//             }
//             return elements
//           },
//         },
//       ),
//     titleString: column.title,
//     render: (rowData: T, rowIndex: number) => {
//       return h(TableCellDateTimeEdit, {
//         ...component,
//         square: true,
//         // 以下三个属性此处必传
//         mapped: column.key,
//         rowIndex,
//         rowData,
//       })
//     },
//   }
// }

// export const createTableCellTreeSelectionEditColumn = <T extends RowData>(
//   column: TableColumnCreatorProps,
//   component?: TableCellTreeSelectionProps,
// ): TableBaseColumn<T> & { titleString?: string } => {
//   return {
//     ...createNormalColumnWithoutEllipsis({ ...column, dense: true }),
//     title: () =>
//       h(
//         NFlex,
//         {
//           class: `${column.bgClass ? column.bgClass + ' -mx-2 px-2' : ''} ${column.dense ? '-my-2' : ''}`,
//           align: 'center',
//           size: 'small',
//           wrap: false,
//           justify:
//             !column.align || column.align === 'left'
//               ? 'start'
//               : column.align === 'right'
//                 ? 'end'
//                 : 'center',
//         },
//         {
//           default: () => {
//             const elements = [h('span', null, { default: () => column.title })]
//             // 根据 showEditIcon 参数决定是否显示编辑图标，默认为 true
//             if (column.showEditIcon !== false) {
//               elements.push(h(IconScopeTree, { size: 16 }))
//             }
//             return elements
//           },
//         },
//       ),
//     titleString: column.title,
//     render: (rowData: T, rowIndex: number) => {
//       return h(TableCellTreeSelectionEdit, {
//         ...component,
//         // 以下三个属性此处必传
//         mapped: column.key,
//         rowIndex,
//         rowData,
//       })
//     },
//   }
// }

// export const createTableCellPopupEditColumn = <T extends RowData>(
//   column: TableColumnCreatorProps,
//   component?: Partial<TableCellPopupProps>,
// ): TableBaseColumn<T> & { titleString?: string } => {
//   const createdColumn = createNormalColumnWithoutEllipsis({
//     ...column,
//     dense: true,
//   })
//   return {
//     ...createdColumn,
//     title: () =>
//       h(
//         NFlex,
//         {
//           class: `${column.bgClass ? column.bgClass + ' -mx-2 px-2' : ''} ${column.dense ? '-my-2' : ''}`,
//           align: 'center',
//           size: 'small',
//           wrap: false,
//           justify:
//             !column.align || column.align === 'left'
//               ? 'start'
//               : column.align === 'right'
//                 ? 'end'
//                 : 'center',
//         },
//         {
//           default: () => {
//             const elements = [h('span', null, { default: () => column.title })]
//             // 根据 showEditIcon 参数决定是否显示编辑图标，默认为 true
//             if (column.showEditIcon !== false) {
//               elements.push(h(IconPopupEdit, { size: 14 }))
//             }
//             return elements
//           },
//         },
//       ),
//     titleString: column.title,
//     render: (rowData: T, rowIndex: number) => {
//       // 解构 component，单独处理 componentProps 以确保 ComputedRef 被正确解包
//       const { componentProps, ...restComponent } = component || {}
//       return h(TableCellPopupEdit, {
//         ...restComponent,
//         // 使用 unref 解包 componentProps（如果它是 ComputedRef 或 Ref）
//         componentProps: componentProps ? unref(componentProps) : undefined,
//         field: component?.field,
//         mapped: column.key,
//         rowIndex,
//         rowData,
//         width: createdColumn.width ? +createdColumn.width : null,
//       })
//     },
//   }
// }

// export const createConfirmEditColumn = <T extends RowData>(argument: {
//   title: string
//   key: string
//   startRowIndex?: Ref<number | null>
//   selectedRows?: Reactive<Set<number>>
//   bgClass?: string
//   width?: number
//   factor?: number
//   dense?: boolean
//   enableDragAndDrop?: boolean
//   sort?: boolean
//   fixed?: 'left' | 'right'
//   sortPrecedence?: number
//   align?: 'left' | 'center' | 'right'
//   showEditIcon?: boolean // 新增：控制编辑图标显示/隐藏，默认显示
//   cellProps?: (rowData: object, rowIndex: number) => object
//   componentType:
//     | 'text'
//     | 'number'
//     | 'select'
//     | 'tree-select'
//     | 'date'
//     | 'normal-select'
//     | 'fraction'
//     | 'textarea'
//   componentOption: {
//     // 非必传，可使用外层key
//     key?: string
//     hideSearch?: boolean
//     disableCache?: boolean
//     disabled?: boolean | ((rowData: T) => boolean)
//     store?: FormCommonStore
//     renderOptions?: { label: string; key: string }[]
//     label?: string | ((rowData: T) => string)
//     nodeId?: string
//     dateType?: 'date' | 'daterange' | 'datetimerange' | 'datetime'
//     placeholder?: string | ((rowData: T) => string)
//     option?: { type: StringOrNumber }
//     normalOptions?: SelectBaseOption[]
//     normalOptionFn?: (rowData: RowData) => Promise<RowData[]>
//     columnIndex?: number
//     min?: number
//     max?: number | ((rowData: T) => number)
//     labelField?: string
//     valueField?: string
//     precision?: number
//     dateValue?: (rowData: T) => number | number[] | undefined
//     showButton?: boolean
//     multiple?: boolean
//     extraQuery?: KeyValuePair | ((rowData: T) => KeyValuePair)
//     isDateDisabled?: (rowData: T) => (ts: number) => boolean
//     isNumberFocusSelected?: boolean
//     tag?: boolean
//     allowFraction?: boolean
//     prefixString?: string
//     creatable?: boolean // 是否允许动态创建选项
//     ['onUpdate:date']?: (rowData: T, date: number | number[]) => void
//     ['onUpdate:opened']?: (item: T) => void
//     onCellFocused?: (position: {
//       rowIndex: number
//       columnIndex: number
//       rowData: T
//     }) => void // 新增：单元格聚焦事件处理函数
//   }
//   conditionalRender?: (
//     rowData: T,
//     vNode: VNode,
//     rowIndex?: number,
//   ) => VNode | string
//   updateDragDrop?: (ri: number) => void
//   sideValueEvent?: (
//     rowData: T,
//     v:
//       | MaybeArray<SelectBaseOption<string | number>>
//       | string
//       | number
//       | undefined,
//   ) => void
// }): TableBaseColumn<T> & { titleString?: string } => {
//   const width = argument.width
//     ? argument.width
//     : argument.title.length * 16 * (argument.factor || 1) +
//       30 +
//       (argument.sort === undefined || argument.sort ? 30 : 0)
//   return {
//     title: () =>
//       h(
//         NFlex,
//         {
//           class: `${argument.bgClass ? argument.bgClass + ' -mx-2 px-2' : ''} ${argument.dense ? '-my-2' : ''}`,
//           align: 'center',
//           size: 'small',
//           wrap: false,
//           justify:
//             !argument.align || argument.align === 'left'
//               ? 'start'
//               : argument.align === 'right'
//                 ? 'end'
//                 : 'center',
//         },
//         {
//           default: () => {
//             const elements = [
//               h('span', null, { default: () => argument.title }),
//             ]
//             // 根据 showEditIcon 参数决定是否显示编辑图标，默认为 true
//             if (argument.showEditIcon !== false) {
//               elements.push(h(IconEdit))
//             }
//             return elements
//           },
//         },
//       ),
//     cellProps: argument.cellProps,
//     width: width,
//     minWidth: width,
//     titleString: argument.title,
//     align: argument.align || 'left',
//     resizable: argument.dense ? false : true,
//     key: argument.key,
//     defaultSortOrder: false,
//     fixed: argument.fixed,
//     sorter: argument.sort
//       ? {
//           compare: (a, b) =>
//             typeof a[argument.key] === 'number'
//               ? a[argument.key] - b[argument.key]
//               : a[argument.key].localeCompare(b[argument.key]),
//           multiple: argument.sortPrecedence || 1,
//         }
//       : undefined,
//     render: (rowData: T, rowIndex: number) => {
//       const vNode = h(TableConfirmEdit, {
//         rowIndex,
//         columnIndex: argument.componentOption.columnIndex,
//         ...argument.componentOption,
//         enableDragAndDrop: argument.enableDragAndDrop,
//         type: argument.componentType,
//         isDateDisabled:
//           argument.componentOption.isDateDisabled &&
//           argument.componentOption.isDateDisabled(rowData),
//         isNumberFocusSelected: argument.componentOption.isNumberFocusSelected,
//         value:
//           (argument.componentType === 'select' ||
//             argument.componentType === 'tree-select' ||
//             argument.componentType === 'normal-select') &&
//           argument.componentOption.multiple
//             ? (rowData as RowData)[argument.componentOption.key]?.split(',')
//             : argument.componentType === 'date' &&
//                 argument.componentOption.dateType &&
//                 argument.componentOption.dateType !== 'datetime' &&
//                 argument.componentOption.dateValue
//               ? argument.componentOption.dateValue(rowData)
//               : (rowData as RowData)[argument.key],
//         label:
//           typeof argument.componentOption.label === 'string'
//             ? argument.componentOption.label
//             : argument.componentOption.label
//               ? argument.componentOption.label(rowData)
//               : (rowData as RowData)[argument.key],
//         disabled:
//           typeof argument.componentOption.disabled === 'boolean'
//             ? argument.componentOption.disabled
//             : argument.componentOption.disabled
//               ? argument.componentOption.disabled(rowData)
//               : false,
//         max:
//           typeof argument.componentOption.max === 'number'
//             ? argument.componentOption.max
//             : argument.componentOption.max
//               ? argument.componentOption.max(rowData)
//               : undefined,
//         placeholder:
//           typeof argument.componentOption.placeholder === 'string'
//             ? argument.componentOption.placeholder
//             : argument.componentOption.placeholder
//               ? argument.componentOption.placeholder(rowData)
//               : '',
//         align: argument.align || 'left',
//         extraQuery:
//           typeof argument.componentOption.extraQuery === 'function'
//             ? argument.componentOption.extraQuery(rowData)
//             : argument.componentOption.extraQuery,
//         rowData,
//         selectedRows: argument.selectedRows,
//         startRow: argument.startRowIndex
//           ? argument.startRowIndex.value
//           : undefined,
//         ['onUpdate:opened']: () => {
//           if (argument.componentOption['onUpdate:opened']) {
//             argument.componentOption['onUpdate:opened'](rowData)
//           }
//         },
//         ['onUpdate:value']: (value: unknown) => {
//           if (
//             (argument.componentType === 'select' ||
//               argument.componentType === 'tree-select' ||
//               argument.componentType === 'normal-select') &&
//             argument.componentOption.multiple
//           ) {
//             ;(rowData as ObjectType)[
//               argument.componentOption.key || argument.key
//             ] = (value as string[])?.join(',')
//           } else {
//             ;(rowData as ObjectType)[
//               argument.componentOption.key || argument.key
//             ] = value as FilterOptionValue
//           }
//           if (
//             argument.componentType === 'number' ||
//             argument.componentType === 'text'
//           ) {
//             if (argument.sideValueEvent) {
//               argument.sideValueEvent(rowData, value as number | string)
//             }
//           }
//           if (
//             argument.componentType === 'date' &&
//             argument.componentOption['onUpdate:date']
//           ) {
//             argument.componentOption['onUpdate:date'](
//               rowData,
//               value as number | number[],
//             )
//           }
//         },
//         ['onUpdate:side-value']: (v: unknown) => {
//           // console.log(' v:', v);
//           if (v) {
//             if (
//               argument.componentType === 'select' ||
//               argument.componentType === 'tree-select' ||
//               argument.componentType === 'normal-select'
//             ) {
//               const labelField = argument.componentOption.labelField || 'name'
//               if (argument.componentOption.multiple) {
//                 ;(rowData as ObjectType)[argument.key] = (v as ObjectType[])
//                   .map(item => item[labelField])
//                   .join(',')
//               } else {
//                 ;(rowData as ObjectType)[argument.key] = (v as ObjectType)[
//                   labelField
//                 ]
//               }
//             }
//           } else {
//             ;(rowData as ObjectType)[argument.key] = undefined
//           }
//           if (argument.sideValueEvent) {
//             argument.sideValueEvent(rowData, v as number | string)
//           }
//         },
//         // 添加对cell-focused事件的处理
//         ['onCell-focused']: (position: {
//           rowIndex: number
//           columnIndex: number
//         }) => {
//           if (argument.componentOption.onCellFocused) {
//             argument.componentOption.onCellFocused({
//               ...position,
//               rowData,
//             })
//           }
//         },
//         ['onUpdate:drag-start']: ri => {
//           if (argument.startRowIndex) {
//             argument.startRowIndex.value = ri
//           }
//           if (argument.selectedRows) {
//             argument.selectedRows?.clear()
//             argument.selectedRows?.add(ri)
//           }
//         },
//         ['onUpdate:drag-drop']: ri => {
//           if (argument.updateDragDrop) {
//             argument.updateDragDrop(ri)
//           }
//         },
//       })
//       return argument.conditionalRender
//         ? argument.conditionalRender(rowData, vNode, rowIndex)
//         : vNode
//     },
//   }
// }

export const createButtonColumn = <T extends RowData>(argument: {
  buttons: ((rowData: T, rowIndex?: number) => VNode)[]
  width?: number
  fixed?: 'left' | 'right'
}): TableBaseColumn<T> => {
  return {
    title: '操作',
    key: 'action',
    fixed: argument.fixed ?? 'right',
    width: argument.width || 136,
    render: (rowData: T, rowIndex: number) => {
      return h(NFlex, { size: 'small' }, () =>
        argument.buttons.map(fun => fun(rowData, rowIndex)),
      )
    },
  }
}

// export const createActionColumn = <T extends RowData>(argument: {
//   complexForm?: boolean
//   excludeStatus?: boolean
//   excludeEdit?: boolean
//   excludeAuditReverse?: boolean
//   excludeActionKeys?: Key[]
//   width?: number
//   permissionCode?: string
//   vif?: (rowData: RowData) => boolean
//   editLabel?: string
// }): TableBaseColumn<T> => {
//   return {
//     title: '操作',
//     key: 'action',
//     fixed: 'right',
//     width: argument.width || 136,
//     minWidth: argument.width || 136,
//     // maxWidth: 200,
//     render: rowData => {
//       if (argument.vif && !argument.vif(rowData)) {
//         return null
//       }
//       return h(TableAction, {
//         item: rowData,
//         complexForm: argument.complexForm,
//         excludeStatus: argument.excludeStatus,
//         excludeEdit: argument.excludeEdit,
//         excludeAuditReverse: argument.excludeAuditReverse,
//         permissionCode: argument.permissionCode,
//         editLabel: argument.editLabel,
//         excludeActionKeys: argument.excludeActionKeys,
//       })
//     },
//   }
// }

/**
 * 创建单据状态列
 * @param argument 配置参数
 * @returns TableBaseColumn
 */
// export const createDocStatusColumn = <T extends RowData>(argument?: {
//   title?: string
//   key?: string
//   resizable?: boolean
//   statusMap?: Map<string, string>
//   width?: number
//   align?: 'left' | 'center' | 'right'
//   fixed?: 'left' | 'right'
//   useStatusLabel?: boolean
//   useWidthFirst?: boolean // 控制width优先级
// }): TableBaseColumn<T> => {
//   const { tableColumnStatusMap } = useI18nConst()
//   const column = createNormalColumn({
//     ...argument,
//     title: argument?.title || t('bill') + '状态',
//     key: argument?.key || 'docStatus',
//   })
//   return {
//     ...column,
//     align: argument?.align || 'left',
//     fixed: argument?.fixed,
//     resizable: argument?.resizable !== undefined ? argument?.resizable : true,
//     render: (rowData: T) => {
//       const statusKey = argument?.key || 'docStatus'
//       const status = rowData[statusKey] ? `${+rowData[statusKey]}` : '0'
//       return argument?.useStatusLabel
//         ? h(ComponentDocStatus, {
//             statusLabel: rowData[statusKey],
//           })
//         : h(ComponentDocStatus, {
//             status,
//             map: argument?.statusMap || tableColumnStatusMap.value,
//           })
//     },
//   }
// }

/**
 * 创建基础资料状态列
 * @param argument 配置参数
 * @returns TableBaseColumn
 */
// export const createBaseStatusColumn = <T extends RowData>(argument?: {
//   title?: string
//   key?: string
//   resizable?: boolean
//   width?: number
//   align?: 'left' | 'center' | 'right'
// }): TableBaseColumn<T> => {
//   return {
//     ...createNormalColumn({
//       ...argument,
//       title: '状态',
//       key: argument?.key || 'status',
//     }),
//     render: (rowData: T) => {
//       const status = `${+rowData[argument?.key || 'status']}`

//       return h(ComponentBaseStatus, { status })
//     },
//   }
// }

// export const createFilterColumn2 = <T extends RowData>(argument: {
//   column: Reactive<TableBaseColumn<T>>
//   filterKey: string
//   filterConfig?: FilterConfig
//   extra?: boolean
//   sort?: boolean
//   // 额外的列属性
//   extraColumnProps?: Partial<TableBaseColumn<T>>
// }): EnhancedFilterColumn<T> => {
//   const column = {
//     ...argument.column,
//     ...argument.extraColumnProps,
//   } as EnhancedFilterColumn<T>

//   // 设置基础筛选配置
//   column._filterConfig = {
//     type: (argument.filterConfig?.type || 'select') as
//       | 'text'
//       | 'number'
//       | 'date'
//       | 'select'
//       | 'custom',
//     filterable: true,
//     options: {
//       options: (argument.filterConfig?.options?.options || []).map(option => ({
//         label: option.label,
//         value: option.value as FilterOptionValue,
//         disabled: option.disabled,
//       })),
//       multiple: argument.filterConfig?.options?.multiple || true,
//       dateType: argument.filterConfig?.options?.dateType,
//     },
//     // 添加条件筛选配置
//     conditions: argument.filterConfig?.conditions,
//     excludeRows: argument.filterConfig?.excludeRows,
//   }

//   // 根据 sort 参数决定是否启用排序
//   const enableSort = argument.sort === undefined ? false : argument.sort

//   // TODO: 样式待调整
//   // if (enableSort) {
//   //   // 启用排序
//   //   column.sorter = true

//   //   // 自定义排序图标
//   //   column.renderSorter = () => {
//   //     // 获取tableFilter实例
//   //     const tableFilter = useInjectTableFilter()

//   //     // 获取当前列的排序状态
//   //     const sortOrder = tableFilter.getColumnSort?.(argument.filterKey) || false

//   //     // 创建排序图标并添加点击事件
//   //     const sortIcon = h(
//   //       'div',
//   //       {
//   //         class: 'column-sort-icon',
//   //         style:
//   //           'cursor: pointer; display: flex; align-items: center; justify-content: center; height: 100%;',
//   //         onClick: e => {
//   //           e.stopPropagation()
//   //           // 切换排序状态：false -> ascend -> descend -> false
//   //           const nextOrder = !sortOrder
//   //             ? 'ascend'
//   //             : sortOrder === 'ascend'
//   //               ? 'descend'
//   //               : false

//   //           // 更新排序状态
//   //           tableFilter.setSort?.(argument.filterKey, nextOrder)
//   //         },
//   //       },
//   //       [h(IconSortActive, { size: 16, order: sortOrder })],
//   //     )

//   //     return sortIcon
//   //   }
//   // } else {
//   // }
//   column.sorter = false

//   // 重要: 添加filter属性，确保naive-ui显示筛选图标
//   // 这个filter函数可以是一个简单的返回true的函数
//   // 实际的筛选由tableFilter处理
//   column.filter = () => {
//     // 简单的占位filter函数，实际筛选由tableFilter实现
//     // 返回true以便naive-ui能识别此列为可筛选列
//     return true
//   }

//   // 筛选按钮会占据30宽度, +30
//   // column.width = (column.width ? +column.width : ColumnWidth.narrow) + 30

//   // 添加自定义筛选图标渲染
//   column.renderFilterIcon = () => {
//     const tableFilter = useInjectTableFilter()
//     const isActive = tableFilter.getFilter(argument.filterKey) !== undefined

//     return h(IconFilterActive, {
//       size: 16,
//       active: isActive,
//     })
//   }

//   column.renderFilterMenu = (actions: { hide: () => void }): VNodeChild => {
//     // 获取tableFilter实例
//     const tableFilter = useInjectTableFilter()

//     // 注册筛选类型
//     tableFilter.registerFilterType(
//       argument.filterKey,
//       column._filterConfig.type,
//     )

//     // 如果是日期类型，注册日期类型
//     if (
//       column._filterConfig.type === 'date' &&
//       column._filterConfig.options?.dateType
//     ) {
//       tableFilter.registerDateType(
//         argument.filterKey,
//         column._filterConfig.options.dateType as
//           | 'date'
//           | 'daterange'
//           | 'datetimerange',
//       )
//     }

//     // 获取当前筛选值（从tableFilter中获取）
//     const currentFilterValue = tableFilter.getFilter(argument.filterKey)

//     // 内部临时值，只有点击确认后才应用
//     const tempValue = ref<FilterValue | undefined>(currentFilterValue)

//     // 如果是select类型，检查是否需要动态生成选项
//     if (column._filterConfig.type === 'select') {
//       // 检查是否有用户提供的静态选项
//       const hasUserProvidedOptions =
//         Array.isArray(argument.filterConfig?.options?.options) &&
//         argument.filterConfig.options.options.length > 0

//       // 如果没有用户提供的静态选项，则动态生成
//       if (!hasUserProvidedOptions) {
//         // 强制清除该列的选项缓存并生成最新选项
//         tableFilter.valueLabelsMap.value.delete(argument.filterKey)
//         const latestOptions = tableFilter.generateSelectOptions(
//           argument.filterKey,
//         )

//         // 更新选项配置
//         column._filterConfig.options = {
//           ...column._filterConfig.options,
//           options: latestOptions,
//         }
//       }
//     }

//     // 返回筛选组件
//     return h(FilterFactory, {
//       config: column._filterConfig,
//       // 从tableFilter获取值，而不是从列属性获取
//       value: currentFilterValue,
//       hide: actions.hide,
//       ['onUpdate:value']: (value: unknown) => {
//         // 只更新临时值，不直接应用筛选
//         tempValue.value = value as FilterValue | undefined
//       },
//       ['onConfirm']: (value: unknown) => {
//         // 使用临时值更新tableFilter
//         const valueToApply = value !== undefined ? value : tempValue.value

//         // 更新tableFilter状态
//         if (valueToApply === null || valueToApply === undefined) {
//           tableFilter.clearFilter(argument.filterKey)
//         } else {
//           tableFilter.setFilter(argument.filterKey, valueToApply as FilterValue)
//         }

//         // 关闭筛选菜单
//         actions.hide()
//       },
//       ['onReset']: () => {
//         // 清除当前列的筛选
//         tableFilter.clearFilter(argument.filterKey)

//         // 关闭筛选菜单
//         actions.hide()
//       },
//       ['onReset-all']: () => {
//         // 清除所有筛选
//         tableFilter.clearAllFilters()

//         // 关闭筛选菜单
//         actions.hide()
//       },
//     })
//   }

//   return column
// }

/**
 * 创建Select类型的筛选列
 * @param argument 基础列配置和筛选选项配置
 * @returns TableBaseColumn
 */
// export const createSelectFilterColumn = <T extends RowData>(argument: {
//   title: string
//   key: string
//   sort?: boolean
//   toolTip?: boolean
//   sortPrecedence?: number
//   factor?: number
//   bgClass?: string
//   width?: number
//   dense?: boolean
//   resizable?: boolean
//   fixed?: 'left' | 'right'
//   align?: 'center' | 'left' | 'right'
//   conditionalRender?: (
//     rowData: T,
//     vNode: VNode,
//     rowIndex?: number,
//   ) => VNode | string
//   // 筛选相关配置
//   multiple?: boolean
//   filterOptions?: FilterOption[]
//   filterMap?: Map<string, string> // 如果传入filterMap，则自动生成filterOptions和conditionalRender
//   withoutEllipsis?: boolean
//   excludeRows?: ExcludeRows
//   // 行合并配置
//   rowSpan?: (rowData: object) => number
// }): TableBaseColumn<T> => {
//   const {
//     multiple,
//     filterOptions,
//     filterMap,
//     withoutEllipsis,
//     excludeRows,
//     rowSpan,
//     ...baseArgument
//   } = argument

//   // 处理 filterMap 和 conditionalRender 的逻辑
//   let finalFilterOptions = filterOptions || []
//   let finalConditionalRender = argument.conditionalRender

//   if (filterMap) {
//     // 如果没有手动传入 filterOptions，从 filterMap 生成
//     if (!filterOptions || filterOptions.length === 0) {
//       finalFilterOptions = mapToArray(filterMap)
//     }

//     // 只有在用户没有提供自定义 conditionalRender 时，才使用 filterMap 生成默认渲染
//     if (!argument.conditionalRender) {
//       finalConditionalRender = (rowData: T, vNode: VNode, rowIndex: number) => {
//         const value = String(rowData[argument.key])
//         return filterMap.get(value) || vNode
//       }
//     }
//   }

//   const column = withoutEllipsis
//     ? createNormalColumnWithoutEllipsis({
//         ...baseArgument,
//         conditionalRender: finalConditionalRender,
//       })
//     : createNormalColumn({
//         ...baseArgument,
//         conditionalRender: finalConditionalRender,
//       })

//   return createFilterColumn2({
//     column,
//     filterKey: argument.key,
//     filterConfig: {
//       type: 'select',
//       options: {
//         options: finalFilterOptions,
//         multiple: multiple ?? true,
//       },
//       excludeRows: excludeRows,
//     },
//     sort: argument.sort,
//     extraColumnProps: rowSpan ? { rowSpan } : undefined,
//   })
// }

/**
 * 创建Text类型的筛选列
 * @param argument 基础列配置
 * @returns TableBaseColumn
 */
// export const createTextFilterColumn = <T extends RowData>(argument: {
//   title: string
//   key: string
//   sort?: boolean
//   toolTip?: boolean
//   factor?: number
//   sortPrecedence?: number
//   bgClass?: string
//   width?: number
//   dense?: boolean
//   resizable?: boolean
//   fixed?: 'left' | 'right'
//   align?: 'center' | 'left' | 'right'
//   conditionalRender?: (
//     rowData: T,
//     vNode: VNode,
//     rowIndex?: number,
//   ) => VNode | string
//   withoutEllipsis?: boolean
// }): TableBaseColumn<T> => {
//   const { withoutEllipsis, ...baseArgument } = argument
//   const column = withoutEllipsis
//     ? createNormalColumnWithoutEllipsis(baseArgument)
//     : createNormalColumn(baseArgument)
//   return createFilterColumn2({
//     column,
//     filterKey: argument.key,
//     filterConfig: {
//       type: 'text',
//     },
//     sort: argument.sort,
//   })
// }

/**
 * 创建Number类型的筛选列
 * @param argument 基础列配置
 * @returns TableBaseColumn
 */
// export const createNumberFilterColumn = <T extends RowData>(argument: {
//   title: string
//   key: string
//   sort?: boolean
//   toolTip?: boolean
//   sortPrecedence?: number
//   bgClass?: string
//   width?: number
//   dense?: boolean
//   factor?: number
//   resizable?: boolean
//   fixed?: 'left' | 'right'
//   align?: 'center' | 'left' | 'right'
//   conditionalRender?: (
//     rowData: T,
//     vNode: VNode,
//     rowIndex?: number,
//   ) => VNode | string
//   // 数字类型特有配置
//   min?: number
//   max?: number
//   withoutEllipsis?: boolean
// }): TableBaseColumn<T> => {
//   const { withoutEllipsis, ...baseArgument } = argument
//   const column = withoutEllipsis
//     ? createNormalColumnWithoutEllipsis(baseArgument)
//     : createNormalColumn(baseArgument)
//   return createFilterColumn2({
//     column,
//     filterKey: argument.key,
//     filterConfig: {
//       type: 'number',
//       options: {
//         min: argument.min,
//         max: argument.max,
//       },
//     },
//     sort: argument.sort || true,
//   })
// }

/**
 * 创建带筛选功能的基础资料状态列
 * @param argument 配置参数
 * @returns TableBaseColumn
 */
// export const createBaseStatusFilterColumn = <T extends RowData>(argument?: {
//   title: string
//   key: string
//   width?: number
//   align?: 'left' | 'center' | 'right'
// }): TableBaseColumn<T> => {
//   const { t } = useI18n()
//   const column = createBaseStatusColumn({
//     ...argument,
//     title: '状态',
//     key: argument?.key || 'status',
//   })
//   const filterKey = argument?.key || 'status'

//   return createFilterColumn2({
//     column,
//     filterKey,
//     filterConfig: {
//       type: 'select',
//       options: {
//         options: [
//           { label: t('enable'), value: '1' },
//           { label: t('disable'), value: '0' },
//         ],
//         multiple: true,
//       },
//     },
//     sort: false,
//   })
// }

/**
 * 创建带筛选功能的单据状态列
 * @param argument 配置参数
 * @returns TableBaseColumn
 */
// export const createDocStatusFilterColumn = <T extends RowData>(argument?: {
//   title?: string
//   key?: string
//   statusMap?: Map<string, string>
//   width?: number
//   align?: 'left' | 'center' | 'right'
// }): TableBaseColumn<T> => {
//   const { tableColumnStatusMap } = useI18nConst()
//   const column = createDocStatusColumn(argument)
//   const filterKey = argument?.key || 'docStatus'

//   const map = argument?.statusMap || tableColumnStatusMap.value
//   // 将Map转换为筛选选项数组
//   const filterOptions = Array.from(map.entries()).map(([value, label]) => ({
//     label,
//     value,
//   }))

//   return createFilterColumn2({
//     column,
//     filterKey,
//     filterConfig: {
//       type: 'select',
//       options: {
//         options: filterOptions,
//         multiple: true,
//       },
//     },
//     sort: false,
//   })
// }

/**
 * 创建Date类型的筛选列
 * @param argument 基础列配置
 * @returns TableBaseColumn
 */
// export const createDateFilterColumn = <T extends RowData>(argument: {
//   title: string
//   key: string
//   sort?: boolean
//   toolTip?: boolean
//   sortPrecedence?: number
//   bgClass?: string
//   width?: number
//   dense?: boolean
//   resizable?: boolean
//   fixed?: 'left' | 'right'
//   align?: 'center' | 'left' | 'right'
//   conditionalRender?: (
//     rowData: T,
//     vNode: VNode,
//     rowIndex?: number,
//   ) => VNode | string
//   // 日期类型特有配置
//   dateType?: 'date' | 'daterange' | 'datetimerange'
//   withoutEllipsis?: boolean
// }): TableBaseColumn<T> => {
//   const { withoutEllipsis, ...baseArgument } = argument
//   const column = withoutEllipsis
//     ? createNormalColumnWithoutEllipsis(baseArgument)
//     : createNormalColumn(baseArgument)
//   return createFilterColumn2({
//     column,
//     filterKey: argument.key,
//     filterConfig: {
//       type: 'date',
//       options: {
//         dateType: (argument.dateType || 'daterange') as
//           | 'date'
//           | 'daterange'
//           | 'datetimerange',
//       },
//     },
//     sort: argument.sort || true,
//   })
// }
/**
 * @description 用于在表格列生成后手动设置过滤列的filterOptions，固定列的内容要把key加入filterColumnWithFixedOptions避免冲突
 * @date 2025-24-06
 * @template T
 * @param {Reactive<TableColumn<T>[]>} columns
 * @param {T[]} data
 */
export const resetTableColumnFilterOptions = <T>(
  columns: Reactive<TableColumn<T>[]>,
  data: T[],
  excludeKeys?: string[],
) => {
  const toSkipColumnKeys = filterColumnWithFixedOptions.concat(
    excludeKeys || [],
  )
  columns.forEach(column => {
    if (
      (column as TableBaseColumn<T>).filter &&
      !toSkipColumnKeys.includes((column as TableBaseColumn<T>).key as string)
    ) {
      const options = Array.from(
        new Set(
          data
            .filter(item => item[(column as TableBaseColumn<T>).key as keyof T])
            .map(item => item[(column as TableBaseColumn<T>).key as keyof T]),
        ),
        item => ({
          label: String(item),
          value: String(item),
        }),
      )
      // console.log(' options:', options);
      ;(column as TableBaseColumn<T>).filterOptions = options
    }
  })
}

const filterColumnWithFixedOptions = [
  'status',
  'isAdmin',
  'docStatus',
  'inModules',
  'outModules',
  'genCardFlag',
  'isCalculateSingleQty',
  'exceedLimitHandleMode',
  'genYieldFlag',
  'typeAttribute',
  'amountCalculationRadix',
]

/**
 * 创建复选框列，用于显示"是/否"状态
 * @param argument 配置参数
 * @returns TableBaseColumn
 */
export const createCheckColumn = <T extends RowData>(argument: {
  title: string
  key: string
  // 映射关系，如 { '0': '否', '1': '是' }，默认为 yesOrNoMap
  checkMap?: Map<string, string>
  // 默认值，当数据为空时使用
  defaultValue?: string
  trueValue?: string | number // 代表"是"的值，默认为 '1'
  falseValue?: string | number // 代表"否"的值，默认为 '0'
  sort?: boolean
  sortPrecedence?: number
  bgClass?: string
  width?: number
  dense?: boolean
  resizable?: boolean
  fixed?: 'left' | 'right'
  align?: 'center' | 'left' | 'right'
  // 复选框变化事件，不传入则为只读状态
  onChange?: (checked: boolean, rowData: T, rowIndex?: number) => void
}): TableBaseColumn<T> => {
  // const { yesOrNoMap } = useI18nConst()

  // 使用默认的 yesOrNoMap 或传入的 checkMap
  // const checkMap = argument.checkMap

  // 计算列宽度，默认根据标题长度计算
  const width = argument.width || argument.title.length * 16 + 40

  return {
    title: () =>
      h(
        'div',
        {
          class: `${argument.bgClass ? argument.bgClass + ' -mx-2 px-2' : ''} ${argument.dense ? '-my-2' : ''}`,
        },
        { default: () => argument.title },
      ),
    width: width,
    minWidth: width,
    align: argument.align || 'center',
    resizable: argument.resizable === undefined ? true : argument.resizable,
    fixed: argument.fixed,
    ellipsis: argument.dense ? undefined : { tooltip: true },
    key: argument.key,
    defaultSortOrder: false,
    sorter: argument.dense
      ? undefined
      : argument.sort === undefined || argument.sort
        ? {
            compare: (a, b) => {
              const aValue = String(
                a[argument.key] || argument.defaultValue || '',
              )
              const bValue = String(
                b[argument.key] || argument.defaultValue || '',
              )
              return aValue.localeCompare(bValue)
            },
            multiple: argument.sortPrecedence || 1,
          }
        : undefined,
    render: (rowData: T, rowIndex: number) => {
      const value = String(rowData[argument.key] || argument.defaultValue || '')
      const isChecked = argument.trueValue ? value === argument.trueValue : value === '1' || value === 'true' || value === '是'

      return h(
        'div',
        {
          class: 'flex items-center justify-center',
        },
        [
          h(NCheckbox, {
            checked: isChecked,
            onUpdateChecked: (checked: boolean) => {
              // 只有传入onChange时才允许编辑
              if (argument.onChange) {
                argument.onChange(checked, rowData, rowIndex)
              }
            },
          }),
        ],
      )
    },
  }
}

/**
 * 创建带筛选功能的复选框列
 * @param argument 配置参数
 * @returns TableBaseColumn
 */
// export const createCheckFilterColumn = <T extends RowData>(argument: {
//   title: string
//   key: string
//   // 映射关系，如 { '0': '否', '1': '是' }，默认为 yesOrNoMap
//   checkMap?: Map<string, string>
//   // 默认值，当数据为空时使用
//   defaultValue?: string
//   sort?: boolean
//   sortPrecedence?: number
//   bgClass?: string
//   width?: number
//   dense?: boolean
//   resizable?: boolean
//   fixed?: 'left' | 'right'
//   align?: 'center' | 'left' | 'right'
//   // 复选框变化事件，不传入则为只读状态
//   onChange?: (checked: boolean, rowData: T, rowIndex?: number) => void
//   // 筛选相关配置
//   multiple?: boolean
//   excludeRows?: ExcludeRows
// }): TableBaseColumn<T> => {
//   const { multiple, excludeRows, ...baseArgument } = argument
//   const { yesOrNoMap } = useI18nConst()

//   // 创建基础复选框列
//   const column = createCheckColumn(baseArgument)

//   // 使用默认的 yesOrNoMap 或传入的 checkMap
//   const checkMap = argument.checkMap || yesOrNoMap.value

//   // 将 checkMap 转换为筛选选项
//   const filterOptions = Array.from(checkMap.entries()).map(
//     ([value, label]) => ({
//       label,
//       value,
//     }),
//   )

//   return createFilterColumn2({
//     column,
//     filterKey: argument.key,
//     filterConfig: {
//       type: 'select',
//       options: {
//         options: filterOptions,
//         multiple: multiple ?? true,
//       },
//       excludeRows: excludeRows,
//     },
//     sort: argument.sort,
//   })
// }

// export const createTableCellUploadEditColumn = <T extends RowData>(
//   column: TableColumnCreatorProps,
//   component?: Partial<TableCellUploadProps>,
// ): TableBaseColumn<T> & { titleString?: string } => {
//   const createdColumn = createNormalColumnWithoutEllipsis({
//     ...column,
//     dense: true,
//     factor: column.factor || 2, // 文件上传列需要更宽
//   })
//   return {
//     ...createdColumn,
//     title: () =>
//       h(
//         NFlex,
//         {
//           class: `${column.bgClass ? column.bgClass + ' -mx-2 px-2' : ''} ${column.dense ? '-my-2' : ''}`,
//           align: 'center',
//           size: 'small',
//           wrap: false,
//           justify:
//             !column.align || column.align === 'left'
//               ? 'start'
//               : column.align === 'right'
//                 ? 'end'
//                 : 'center',
//         },
//         {
//           default: () => {
//             const elements = [h('span', null, { default: () => column.title })]
//             // 根据 showEditIcon 参数决定是否显示编辑图标，默认为 true
//             if (column.showEditIcon !== false) {
//               elements.push(h(IconUpload))
//             }
//             return elements
//           },
//         },
//       ),
//     titleString: column.title,
//     render: (rowData: T, rowIndex: number) => {
//       return h(TableCellUploadEdit, {
//         ...component,
//         field: component?.field || column.key,
//         rowIndex,
//         rowData,
//         width: createdColumn.width ? +createdColumn.width : null,
//       })
//     },
//   }
// }

// export const createTableCellMultipleTransferEditColumn = <T extends RowData>(
//   column: TableColumnCreatorProps,
//   component?: Partial<TableCellMultipleTransferProps>,
// ): TableBaseColumn<T> & { titleString?: string } => {
//   const createdColumn = createNormalColumnWithoutEllipsis({
//     ...column,
//     dense: true,
//   })
//   return {
//     ...createdColumn,
//     title: () =>
//       h(
//         NFlex,
//         {
//           class: `${column.bgClass ? column.bgClass + ' -mx-2 px-2' : ''} ${column.dense ? '-my-2' : ''}`,
//           align: 'center',
//           size: 'small',
//           wrap: false,
//           justify:
//             !column.align || column.align === 'left'
//               ? 'start'
//               : column.align === 'right'
//                 ? 'end'
//                 : 'center',
//         },
//         {
//           default: () => {
//             const elements = [h('span', null, { default: () => column.title })]
//             // 根据 showEditIcon 参数决定是否显示编辑图标，默认为 true
//             if (column.showEditIcon !== false) {
//               elements.push(h(IconPopupEdit, { size: 14 }))
//             }
//             return elements
//           },
//         },
//       ),
//     titleString: column.title,
//     render: (rowData: T, rowIndex: number) => {
//       return h(TableCellMultipleTransferEdit, {
//         ...component,
//         field: component.field,
//         mapped: column.key,
//         rowIndex,
//         rowData,
//         width: createdColumn.width ? +createdColumn.width : null,
//       })
//     },
//   }
// }
