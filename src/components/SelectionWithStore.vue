<script setup lang="ts">
import type { MaybeArray } from 'naive-ui/es/_utils';
import type { OnUpdateValue, SelectBaseOption, SelectOption } from 'naive-ui/es/select/src/interface';
import { computed, nextTick, onBeforeUnmount, ref, watch, type ComputedRef, type Ref, type VNodeChild } from 'vue';
import type { RowData } from 'naive-ui/es/data-table/src/interface';

const props = withDefaults(defineProps<{
  value?: StringOrNumber | StringOrNumber[]
  defaultLabel?: StringOrNumber | StringOrNumber[]
  fallbackOptions?: SelectOption[]
  labelField?: string
  valueField?: string
  disabled?: boolean
  hideSearch?: boolean
  multiple?: boolean
  remote?: boolean
  optionIsDisabled?: (option: RowData) => boolean
  additionalQuery?: SelectionAdditionalQueryType
  size?: 'tiny' | 'small' | 'medium' | 'large'
  clearable?: boolean
  tag?: boolean
  square?: boolean
  renderOptions?: { label: string; key: string }[]
  placeholder?: string
  store: FormCommonStore
  option?: {
    type?: StringOrNumber,
  }
  extraQuery?: Partial<PagedRequestQuery>
  noStatusFilter?: boolean
  creatable?: boolean | (() => boolean) | ComputedRef<boolean> | Ref<boolean> // 是否允许动态创建选项，启用后使用Enter键快速创建，不在下拉框显示。创建的选项值为用户输入的文本
  renderTag?: (info: { option: SelectOption; handleClose: () => void }) => VNodeChild
}>(), {
  clearable: true,
  noStatusFilter: false,
  creatable: false,
  remote: true
})
const emit = defineEmits<{
  'update:value': [MaybeArray<OnUpdateValue> | undefined]
  'update:side-value': [MaybeArray<SelectBaseOption> | undefined]
  'blur': []
  'update:opened': [boolean]
  'clear': []
  'event:keyboard:enter': []
}>()

const selectRef = ref()
const loading = ref(false)
const extraQuery = ref({ ...props.extraQuery })
// 请求ID，用于防止重复请求
const requestId = ref(0)
// 搜索防抖定时器
const searchDebounceTimer = ref<number | null>(null)
// 最后一次搜索的关键词
const lastSearchKeyword = ref('')
// 添加新的状态变量
const lastScrollTime = ref(0)  // 最后一次滚动时间
const scrollThrottleInterval = 300  // 滚动节流间隔
const debounceTime = 300 // 默认防抖时间
// 控制是否重置菜单状态
const shouldResetMenu = ref(true)

// 用于渲染的选项数据（避免UI闪烁）
const displayOptions = ref<SelectOption[]>([])

// 计算 creatable 的实际值，支持多种类型
const creatableValue = computed(() => {
  if (typeof props.creatable === 'function') {
    return props.creatable()
  } else if (props.creatable && typeof props.creatable === 'object' && 'value' in props.creatable) {
    // 处理 ref 和 computed 类型
    return (props.creatable as Ref<boolean> | ComputedRef<boolean>).value
  } else {
    return Boolean(props.creatable ?? false)
  }
})

// 直接使用父组件传入的值，不需要特殊转换
const internalValue = computed(() => {
  return props.value
})

// 处理值更新
const handleValueUpdate = (value: MaybeArray<OnUpdateValue>) => {
  // 直接进行正常的值更新
  emit('update:value', value)
}

// 处理侧边值更新
const handleSideValueUpdate = (sideValue: MaybeArray<SelectBaseOption>) => {
  emit('update:side-value', sideValue)
}

// 处理键盘事件 - 现在主要用于其他非创建相关的键盘事件
const handleKeyDown = (e: KeyboardEvent) => {
  // 创建选项的逻辑已经移到子组件处理，这里可以处理其他键盘事件
  console.log('父组件收到键盘事件:', e.key)
  if (e.key === 'Enter' || e.key === 'NumpadEnter') {
    emit('event:keyboard:enter')
  }
}

// 处理失去焦点事件
const handleBlur = () => {
  // 发出失去焦点事件
  emit('blur')
}



// 计算属性改为使用渲染数据
const computedOptions = computed(() => {
  return displayOptions.value
})

// 修改loadData函数，使用缓存机制
const loadData = (query?: string) => {
  // 如果已经在加载中，不重复发起请求
  if (loading.value) return

  loading.value = true
  // 生成新的请求ID
  const currentRequestId = ++requestId.value

  const currentPage = props.option?.type
    ? (typeof props.store.searchedData === 'function'
      ? props.store.searchedData(props.option.type).current
      : (props.store.$state?.searchedData?.[props.option.type]?.current || 0))
    : props.store.$state.searchedData.current

  // 判断是否是新的搜索条件
  const isNewSearch = query !== undefined && query !== lastSearchKeyword.value

  // 如果是新的搜索条件，更新lastSearchKeyword
  if (isNewSearch) {
    lastSearchKeyword.value = query || ''
    // 搜索时需要重置菜单状态
    shouldResetMenu.value = true
  } else if (currentPage >= 1) {
    // 滚动分页时不重置菜单状态, 判断页码，否则默认不会聚焦到下拉选项上
    shouldResetMenu.value = false
  }

  const queryParams: Partial<PagedRequestQuery> = {
    pageNum: isNewSearch ? 1 : currentPage + 1, // 新搜索重置页码
    pageSize: import.meta.env.VITE_APP_VIRTUAL_PAGESIZE,
    keyword: query,
    type: props.option?.type,
    ...extraQuery.value
  }
  // 查询的时候可以看到禁用的选项
  if (!props.noStatusFilter) {
    queryParams.status = '1'
    queryParams.docStatus = '2'
  }

  // 如果是新的搜索条件，先清空store中的数据
  if (isNewSearch) {
    // 清空store数据，但不同步displayOptions，保持当前显示避免闪烁
    props.store.clearFussyData(props.option?.type)
  }

  props.store.loadFussyData(queryParams).then(() => {
    // 只处理最新的请求结果
    if (currentRequestId === requestId.value) {
      // 使用 nextTick 确保 store 状态完全更新后再同步数据
      nextTick(() => {
        // 获取基础选项数据
        const getBaseOptions = (): SelectOption[] => {
          if (props.option?.type) {
            const searchedData = typeof props.store.searchedData === 'function'
              ? props.store.searchedData(props.option.type)
              : props.store.$state?.searchedData?.[props.option.type]
            return searchedData?.records || []
          }
          return props.store.$state.searchedData.records || []
        }

        // 直接更新显示选项：只显示基础选项，不包含创建的选项
        displayOptions.value = props.optionIsDisabled ? getBaseOptions().map(item => ({
          ...item,
          disabled: props.optionIsDisabled!(item)
        })) : [...getBaseOptions()]
      })
    }
  }).catch((error: any) => {
    console.error('搜索请求失败:', error)
  }).finally(() => {
    // 只处理最新的请求结果
    if (currentRequestId === requestId.value) {
      loading.value = false
    }
  })
}

// 优化防抖处理搜索请求
const debounceLoadData = (query?: string) => {
  // 清除之前的定时器
  if (searchDebounceTimer.value !== null) {
    clearTimeout(searchDebounceTimer.value)
  }

  // 设置新的定时器，使用props中的debounceTime
  searchDebounceTimer.value = setTimeout(() => {
    // 更新最后一次搜索的关键词
    lastSearchKeyword.value = query || ''

    // 执行数据加载
    loadData(query)

    // 重置定时器引用
    searchDebounceTimer.value = null
  }, debounceTime) as unknown as number
}

// 优化滚动处理函数
const handleScroll = () => {
  const now = Date.now()
  // 使用节流控制滚动请求
  if (now - lastScrollTime.value > scrollThrottleInterval) {
    lastScrollTime.value = now
    loadData()
  }
}

// 优化handleOpenChange函数
const handleOpenChange = (opened: boolean) => {

  if (opened) {
    // 每次打开下拉框时都重新加载数据
    handleReload()
  } else {
    // 清空渲染数据
    displayOptions.value = []
  }

  emit('update:opened', opened)
}

// 优化handleReload函数
const handleReload = (query?: string) => {
  // 重载时也需要重置菜单状态
  shouldResetMenu.value = true

  // 清除模糊查询数据
  props.store.clearFussyData(props.option?.type)

  // 加载新数据
  if (query !== undefined) {
    // 更新最后搜索关键词
    lastSearchKeyword.value = query
    debounceLoadData(query)
  } else {
    // 非搜索触发的重载，直接加载
    loadData(query)
  }
}

// 清理定时器
onBeforeUnmount(() => {
  if (searchDebounceTimer.value !== null) {
    clearTimeout(searchDebounceTimer.value)
  }
})

defineExpose({
  focus: () => {
    if (selectRef.value && typeof selectRef.value.focus === 'function') {
      selectRef.value.focus()
    }
  },
  blur: () => {
    selectRef.value?.blur()
  },
  focusInput: () => {
    nextTick(() => {
      const selectDom = selectRef.value?.$el as HTMLElement
      if (selectDom) {
        const input = selectDom.querySelector('.n-base-selection-input') as HTMLInputElement
        if (input) {
          input.focus()
          const len = input.value.length
          input.setSelectionRange(len, len)
        }
      }
    })
  },
  refreshOptions: () => {
    // 清除模糊查询数据
    props.store.clearFussyData(props.option?.type)
    // 重新加载数据
    loadData()
  }
})

watch(() => props.extraQuery, () => {
  extraQuery.value = { ...extraQuery.value, ...props.extraQuery }
})
</script>

<template>
  <div class="w-full">
    <SelectionWithRemoteAndReload
      ref="selectRef"
      :clearable="clearable"
      :value="internalValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :hide-search="hideSearch"
      :multiple="multiple"
      :square="square"
      :tag="tag"
      :remote="remote"
      :extra-query="extraQuery"
      :size="size"
      :label-field="labelField"
      :value-field="valueField"
      :additional-query="additionalQuery"
      :render-options="renderOptions"
      :reset-menu-on-options-change="shouldResetMenu"
      :render-tag="renderTag"
      :fallback-option="(value: string | number) => {
        // 从fallbackOptions中查找
        if (multiple && Array.isArray(fallbackOptions)) {
          const found = fallbackOptions.find((opt: SelectOption) => opt[(valueField || 'id')] == value)
          if (found) return found
        }

        // 最后使用默认值
        return { [labelField || 'name']: defaultLabel || String(value), [valueField || 'id']: value }
      }"
      :options="computedOptions"
      :loading="loading"
      :creatable="creatableValue"
      @update:scroll="handleScroll"
      @update:reload="handleReload"
      @update:value="handleValueUpdate"
      @update:side-value="handleSideValueUpdate"
      @blur="handleBlur"
      @clear="() => {
        emit('update:value', undefined)
        emit('clear')
      }"
      @update:opened="handleOpenChange"
      @keydown="handleKeyDown"
      @update:extra-query="(key: string, value: string) => {
        extraQuery[key] = value
        handleReload(lastSearchKeyword)
      }"
    >
      <template #action>
        <slot name="action" />
      </template>
    </SelectionWithRemoteAndReload>
  </div>
</template>
