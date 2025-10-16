import {
  useDialog,
  useDialogReactiveList,
  useLoadingBar,
  useNotification,
  type DialogOptions,
  type NotificationOptions,
} from 'naive-ui'
import { computed, nextTick, ref, type Ref } from 'vue'

export const useNotificationWithDefaults = () => {
  const notification = useNotification()

  const notifySuccess = (options?: NotificationOptions) => {
    notification.success({
      title: '成功',
      duration: 1000,
      keepAliveOnHover: true,
      ...options,
    })
  }

  const notifyWarning = (options?: NotificationOptions) => {
    notification.warning({
      title: '警告',
      duration: 1000,
      keepAliveOnHover: true,
      ...options,
    })
  }

  const notifyError = (options?: NotificationOptions) => {
    notification.error({
      title: '错误',
      duration: 3000,
      keepAliveOnHover: true,
      ...options,
    })
  }

  return { notifySuccess, notifyError, notifyWarning }
}
export const useDialogWithDefaults = () => {
  const dialog = useDialog()
  const dialogList = useDialogReactiveList()
  const dialogCount = computed(
    () => dialogList.value.filter((el: DialogOptions) => el.type === 'error').length,
  )

  const dialogWarning = (options?: DialogOptions) => {
    return dialog.warning({
      autoFocus: false,
      title: '警告',
      positiveText: '确认',
      contentClass: 'max-h-96 overflow-auto',
      transformOrigin: 'center',
      onAfterEnter: () => {
        nextTick(() => {
          const confirmButton: HTMLButtonElement | null = document.querySelector(
            '.n-dialog .n-button--warning-type',
          )
          if (confirmButton) {
            confirmButton.focus()
          }
        })
      },
      ...options,
    })
  }

  const dialogError = (options?: DialogOptions) => {
    if (dialogCount.value > 0) return // 阻止多次error弹窗
    return dialog.error({
      title: '错误',
      contentClass: 'max-h-96 overflow-auto',
      positiveText: '确认',
      // negativeText: t('cancel'),
      transformOrigin: 'center',
      ...options,
    })
  }

  return { dialogWarning, dialogError }
}

export const useStoreDataStructure = <T extends BaseEntity, D = Partial<T>>(
  request: CommonRequest<T, D>,
) => {
  const {
    data,
    loadDataList,
    delMasData,
    dataCreatedOrEdited,
    clearStoredData,
    searchedData,
    loadFussyData,
    clearFussyData,
  } = useStorePlainStructure(request as BaseCommonRequest<T, D>)

  const createDTO = async (params: D) => {
    const res: InfoResponse<T> = (await request.create(params))?.data
    if (res.code === 200) {
      dataCreatedOrEdited.value = true
      return Promise.resolve(res.data)
    } else if (res.code === 505) {
      return Promise.reject(res.message)
    } else {
      return Promise.reject(res.message)
    }
  }

  const editDTO = async (params: D) => {
    const res: InfoResponse<T> = (await request.edit(params))?.data
    if (res.code === 200) {
      dataCreatedOrEdited.value = true
      return Promise.resolve(res.data)
    } else if (res.code === 505) {
      return Promise.reject(res.message)
    } else {
      return Promise.reject(res.message)
    }
  }

  const getDTO = async (params: { id: string; menuId?: string }) => {
    if (request.getDetail) {
      const res: InfoResponse<T> = (await request.getDetail(params))?.data
      if (res.code === 200) {
        return Promise.resolve(res.data)
      } else {
        return Promise.reject(res.message)
      }
    } else {
      return data.value.records.find((item: T) => item.id === params.id) as T
    }
  }

  const updateDTO = async (params: { id: string; status: string }) => {
    if (request.updateStatus) {
      const res: CommonResponse = (await request.updateStatus(params)).data
      if (res.code === 200) {
        const index = data.value.records.findIndex((item: T) => item.id === params.id)
        if (index !== -1 && data.value.records.length && data.value.records[index]) {
          data.value.records[index].status = params.status
        }
      } else {
        return Promise.reject(res.message)
      }
    }
  }

  return {
    data,
    loadDataList,
    searchedData,
    loadFussyData,
    clearFussyData,
    createDTO,
    editDTO,
    updateDTO,
    getDTO,
    delMasData,
    dataCreatedOrEdited,
    clearStoredData,
  }
}

export const useStorePlainStructure = <T extends BaseEntity, D = Partial<T>>(
  request: BaseCommonRequest<T, D>,
) => {
  const data: Ref<PagedResponse<T>> = ref({
    current: 1,
    size: 50,
    records: [],
    total: 0,
    pages: 1,
  })
  const initialSearchData = {
    current: 0,
    size: 50,
    records: [],
    total: 0,
    pages: 1,
  }
  const searchedData: Ref<PagedResponse<T>> = ref({
    ...initialSearchData,
  })

  const loadFussyData = async (query: PagedRequestQuery) => {
    if (dataCreatedOrEdited.value) {
      clearFussyData()
    }
    if (
      query.pageNum &&
      query.pageNum > searchedData.value.current &&
      query.pageNum <= searchedData.value.pages &&
      request.search
    ) {
      const res: PagedDataResponse<T> = (await request.search(query))?.data
      if (res.code === 200) {
        searchedData.value.current = res.data.current
        searchedData.value.total = res.data.total
        searchedData.value.pages = res.data.pages
        searchedData.value.records = searchedData.value.records.concat(res.data.records)
        return Promise.resolve(res.data)
      } else {
        return Promise.reject(res.message)
      }
    } else {
      return Promise.resolve()
    }
  }

  const clearFussyData = () => {
    searchedData.value = { ...initialSearchData }
    dataCreatedOrEdited.value = false
  }
  const dataCreatedOrEdited = ref(false)

  const loadDataList = async (query: PagedRequestQuery) => {
    const res: PagedDataResponse<T> = (await request.getList(query))?.data
    if (res.code === 200) {
      data.value = res.data
      return Promise.resolve()
    } else if (res.code === 505) {
      return Promise.resolve(res)
    } else {
      return Promise.reject(res.message)
    }
  }

  const delMasData = async (params: {
    idList: string[]
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [property: string]: any
  }) => {
    if (request.delMasData) {
      const res: CommonResponse = (await request.delMasData(params)).data
      if (res.code === 200) {
        return Promise.resolve()
      } else {
        return Promise.reject(res.message)
      }
    }
  }

  const clearStoredData = () => {
    data.value = {
      current: 1,
      size: 50,
      records: [],
      total: 0,
      pages: 1,
    }
  }

  return {
    data,
    loadDataList,
    delMasData,
    dataCreatedOrEdited,
    clearFussyData,
    loadFussyData,
    clearStoredData,
    searchedData,
  }
}

export const useSearchCondition = (
  store: FormCommonStore,
  defaultQuery?: KeyValuePair,
  afterLoad?: () => void,
) => {
  const initialState = ref<PagedRequestQuery>({
    pageNum: 1,
    pageSize: +import.meta.env.VITE_APP_PAGESIZE,
    keyword: '',
    docStatus: '',
    beginDocDate: '',
    endDocDate: '',
    type: '',
    status: '',
    compId: '',
    ...defaultQuery,
  })
  const message = ref('')
  const loading = ref(false)
  const loadingBar = useLoadingBar()
  const search = ref<PagedRequestQuery>({
    ...initialState.value,
  })

  const loadPageData = () => {
    loading.value = true
    loadingBar.start()
    message.value = ''
    const toTrim = { ...search.value }
    for (const key in toTrim) {
      if (Object.prototype.hasOwnProperty.call(toTrim, key)) {
        const element = toTrim[key]
        if (typeof element === 'string') {
          toTrim[key] = toTrim[key].trim()
        }
      }
    }
    return store
      .loadDataList(toTrim)
      .then((res: CommonResponse) => {
        if (afterLoad) {
          afterLoad()
        }
        if (res && res.code === 505) {
          message.value = res.message
        }
      })
      .finally(() => {
        loading.value = false
        loadingBar.finish()
      })
  }

  const handleValidateReset = () => {
    search.value = { ...initialState.value }
    loadPageData()
  }

  const updateValueByKey = (key: string, value: string | number | boolean | string[] | null) => {
    search.value[key] = value
  }

  const clearByKey = (v: string) => {
    search.value[v] = ''
    loadPageData()
  }

  return {
    search,
    handleValidateReset,
    clearByKey,
    updateValueByKey,
    loading,
    loadPageData,
    initialState,
    message,
  }
}
