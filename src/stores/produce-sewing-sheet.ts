import { produceSewingSheetRequest } from '@/lib/requests'
import { mapToArray, objectToMap, setErrorToStore } from '@/lib/functions'
import { defineStore } from 'pinia'
import { useStoreDataStructure } from '@/lib/composable'
import { computed } from 'vue'

export const useProduceSewingSheetStore = defineStore('produce-sewing-sheet', () => {
  const yesOrNo = computed(() => ({ '1': '是', '0': '否' }))
  const yesOrNoMap = computed(() => objectToMap(yesOrNo.value))
  const yesOrNoOptions = computed(() => mapToArray(yesOrNoMap.value))
  const {
    data,
    searchedData,
    clearFussyData,
    loadDataList,
    loadFussyData,
    createDTO,
    editDTO,
    updateDTO,
    delMasData,
    getDTO,
  } = useStoreDataStructure(produceSewingSheetRequest)
  // const verificationStatusMap = computed(() => {
  //   const map = baseVerificationStatusMap.value
  //   map.set('7', t('invalided'))
  //   return map
  // })
  // const verificationStatusOptions = computed(() =>
  //   mapToArray(verificationStatusMap.value),
  // )

  // const delSlaveData = async (params: {
  //   masId: string
  //   idList: string[]
  // }) => {
  //   const res: CommonResponse = (
  //     await produceSewingSheetRequest.delSlaveData(params)
  //   ).data
  //   if (res.code === 200) {
  //   } else {
  //     setErrorToStore(res)
  //     return Promise.reject()
  //   }
  // }

  const decideType = computed(() => ({
    '1': '不良品',
    '2': '次品',
  }))
  const decideTypeMap = computed(() => objectToMap(decideType.value))
  const decideTypeOptions = computed(() => mapToArray(decideTypeMap.value))

  const getByBarcode = async (params: {
    barcode?: string
    compId?: string
    [property: string]: any
  }) => {
    const res: InfoResponse<ProduceSewingIssuing> = (
      await produceSewingSheetRequest.getByBarcode(params)
    ).data
    if (res.code === 200) {
      return Promise.resolve(res.data)
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  const getSizeList = async (params: {
    sizeId?: string
    itemId?: string
    prodOrderId?: string
  }) => {
    const res: ArrayDataResponse<ProduceSewingIssuingDtl> = (
      await produceSewingSheetRequest.getSizeList(params)
    ).data
    if (res.code === 200) {
      return Promise.resolve(res.data)
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  // const getPrintData = async (params: { idList: string[] }) => {
  //   const res: ArrayDataResponse<ProduceSewingSchedulingDtl> = (
  //     await produceSewingSheetRequest.getPrintData(params)
  //   ).data
  //   if (res.code === 200) {
  //     return Promise.resolve(res.data)
  //   } else {
  //     setErrorToStore(res)
  //     return Promise.reject()
  //   }
  // }

  const invalidMasData = async (params: { idList: string[] }) => {
    const res: CommonResponse = (await produceSewingSheetRequest.invalidMasData(params)).data
    if (res.code === 200) {
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  const audit = async (params: AuditRequestParams) => {
    const res: CommonResponse = (await produceSewingSheetRequest.audit(params)).data
    if (res.code === 200) {
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  // const getProduceOrderList = async (query: Partial<PagedRequestQuery>) => {
  //   const res: ArrayDataResponse<ProduceOrder> = (
  //     await produceSewingSheetRequest.getProduceOrderList({
  //       ...query,
  //       docStatus: '2',
  //     })
  //   ).data
  //   if (res.code === 200) {
  //     return Promise.resolve(res.data)
  //   } else {
  //     setErrorToStore(res)
  //     return Promise.reject()
  //   }
  // }

  return {
    storeListData: data,
    loadDataList,
    createDTO,
    editDTO,
    getDTO,
    updateDTO,
    delMasData,
    loadFussyData,
    searchedData,
    clearFussyData,
    audit,
    // verificationStatusOptions,
    // verificationStatusMap,
    invalidMasData,
    // getProduceOrderList,
    getByBarcode,
    decideTypeMap,
    decideTypeOptions,
    getSizeList,
    // getPrintData,
  }
})
