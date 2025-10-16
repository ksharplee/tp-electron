import { useStoreDataStructure } from '@/lib/composable'
import { organizationRequest } from '@/lib/requests'
import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'

export const useBaseOrganizationStore = defineStore('organization', () => {
  const {
    getDTO,
    createDTO,
    editDTO,
    loadDataList,
    data,
    clearFussyData,
    searchedData,
    loadFussyData,
  } = useStoreDataStructure(organizationRequest)

  const initialState = {
    current: 0,
    size: 50,
    records: [],
    total: 0,
    pages: 1,
  }

  // 为 scheduList 添加独立的数据状态，参考 loadFussyData 的分页模式
  const scheduData: Ref<PagedResponse<BaseOrganization>> = ref({
    current: 0,
    size: 50,
    records: [],
    total: 0,
    pages: 1,
  })

  // 用于跟踪 scheduList 数据是否被创建或编辑
  const scheduDataCreatedOrEdited = ref(false)

  const updateDTO = async (params: { id: string; status: string }) => {
    const res: CommonResponse = (await organizationRequest.updateStatus!(params)).data
    if (res.code === 200) {
      const index = data.value.records.findIndex((item: BaseOrganization) => item.id === params.id)
      if (index !== -1 && data.value.records && data.value.records[index]) {
        data.value.records[index].status = params.status
      }
    } else {
      return Promise.reject(res.message)
    }
  }

  const clearStoredData = () => {
    data.value = { ...initialState }
  }

  // 参考 loadFussyData 实现 scheduList 分页功能
  const loadScheduList = async (query: PagedRequestQuery) => {
    // 如果数据被创建或编辑，清空现有数据
    if (scheduDataCreatedOrEdited.value) {
      clearScheduData()
    }

    // 检查分页条件：当前页码大于已加载的页码且不超过总页数
    if (
      query.pageNum &&
      query.pageNum > scheduData.value.current &&
      query.pageNum <= scheduData.value.pages &&
      organizationRequest.scheduList
    ) {
      const res: PagedDataResponse<BaseOrganization> = (await organizationRequest.scheduList(query))
        ?.data
      if (res.code === 200) {
        // 更新分页状态
        scheduData.value.current = res.data.current
        scheduData.value.total = res.data.total
        scheduData.value.pages = res.data.pages
        // 将新数据追加到现有记录中（增量加载）
        scheduData.value.records = scheduData.value.records.concat(res.data.records)
        return Promise.resolve(res.data)
      } else {
        return Promise.reject(res.message)
      }
    } else {
      return Promise.resolve()
    }
  }

  // 清空 scheduList 数据，参考 clearFussyData
  const clearScheduData = () => {
    scheduData.value = { ...initialState }
    scheduDataCreatedOrEdited.value = false
  }

  // 设置 scheduList 数据创建或编辑状态
  const setScheduDataCreatedOrEdited = (value: boolean) => {
    scheduDataCreatedOrEdited.value = value
  }

  return {
    storeListData: data,
    loadDataList,
    createDTO,
    updateDTO,
    editDTO,
    getDTO,
    clearStoredData,
    loadFussyData,
    clearFussyData,
    searchedData,
    // 新增 scheduList 相关方法，参考 loadFussyData 的分页模式
    scheduData,
    loadScheduList,
    clearScheduData,
    scheduDataCreatedOrEdited,
    setScheduDataCreatedOrEdited,
  }
})
