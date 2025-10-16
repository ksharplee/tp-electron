import { departmentRequest } from '@/lib/requests'
import { setErrorToStore, getTreeKeys, objectToMap, mapToArray } from '@/lib/functions'
import { computed, ref, type Ref } from 'vue'
import { defineStore } from 'pinia'

export const useBaseDepartmentStore = defineStore('department', () => {
  const treeData: Ref<Map<string, BaseDepartment[]>> = ref(new Map())
  const expandedKeys: Ref<Map<string, (number | string)[]>> = ref(new Map())
  const keys: Map<string, (number | string)[]> = new Map()
  const pattern = ref('')

  const currentNodeData = computed(
    () => (id: string) => treeData.value.get(id) || [],
  )

  const filteredDepartmentList = computed(() => (id: string) => {
    // console.log(' filteredDepartmentList - id:', id)
    // console.log(pattern.value)

    if (!pattern.value) {
      return treeData.value.get(id) || []
    }
    return filterTreeNodeByPattern(treeData.value.get(id) || [])
  })

  const filterTreeNodeByPattern = (v: BaseDepartment[]): BaseDepartment[] => {
    return v.reduce((acc: BaseDepartment[], item: BaseDepartment) => {
      // Check if item itself matches the pattern
      const matchesSelf =
        pattern.value &&
        (item.name.trim().includes(pattern.value.trim()) ||
          item.code?.trim().includes(pattern.value.trim()))

      // If there are children, recursively filter them
      if (item.children) {
        const filteredChildren = filterTreeNodeByPattern(item.children)
        // Keep the item if it matches or has matching children
        if (matchesSelf || filteredChildren.length > 0) {
          acc.push({
            ...item,
            children: filteredChildren,
          })
        }
      } else if (matchesSelf) {
        // For leaf nodes, only keep if they match
        acc.push({ ...item })
      }

      return acc
    }, [])
  }

  const loadStoreData = async (compId?: string,
    extraQuery?: Partial<PagedRequestQuery>) => {
    const id = compId || '0'
    const res: ArrayDataResponse<BaseDepartment> = (
      await departmentRequest.getList({
        compId: id,
        ...extraQuery
      })
    )?.data
    if (res.code === 200) {
      treeData.value.set(id, res.data)
      const temp = getTreeKeys({
        children: res.data,
        id: '',
      })
      expandedKeys.value.set(id, temp)
      keys.set(id, temp)
      return Promise.resolve()
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  const createDTO = async (params: BaseDepartmentRequestParams) => {
    const res = (await departmentRequest.create(params))?.data
    if (res.code === 200) {
      return Promise.resolve()
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  const editDTO = async (params: BaseDepartmentRequestParams) => {
    const res = (await departmentRequest.edit(params))?.data
    if (res.code === 200) {
      return Promise.resolve()
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  const updateDTO = async (params: { id: string; status: string }) => {
    const res = (await departmentRequest.updateStatus(params))?.data
    if (res.code === 200) {
      return Promise.resolve()
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  const delMasData = async (params: { idList: string[] }) => {
    const res = (await departmentRequest.delMasData(params))?.data
    if (res.code === 200) {
      return Promise.resolve()
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  const toggleExpandedKeys = (compId: string) => {
    if (compId) {
      if (expandedKeys.value.get(compId)?.length) {
        expandedKeys.value.set(compId, [])
      } else {
        expandedKeys.value.set(compId, keys.get(compId) as (number | string)[])
      }
    }
  }

  const departmentProperty = computed(() => ({
    '0': '前道',
    '1': '染色',
    '2': '后道',
    '3': '包装',
    '4': '业务',
    '5': '综合',
    '6': '其它',
  }))
  const departmentPropertyMap = computed(() =>
    objectToMap(departmentProperty.value),
  )
  const departmentPropertyOptions = computed(() =>
    mapToArray(departmentPropertyMap.value),
  )

  const clearStoredData = (nodeId?: string) =>
    treeData.value.delete(nodeId ?? '0')
  return {
    expandedKeys,
    treeData,
    loadStoreData,
    createDTO,
    updateDTO,
    editDTO,
    clearStoredData,
    currentNodeData,
    delMasData,
    pattern,
    toggleExpandedKeys,
    filteredDepartmentList,
    departmentPropertyMap,
    departmentPropertyOptions,
  }
})
