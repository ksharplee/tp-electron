import { outsourceCheckSheetRequest } from '@/lib/requests'
import { useStoreDataStructure } from '@/lib/composable'
import { defineStore } from 'pinia'
import { computed } from 'vue'
import { mapToArray, objectToMap, setErrorToStore } from '@/lib/functions'

export const useOutsourceCheckSheetStore = defineStore('outsource-check-sheet', () => {
  const {
    data,
    searchedData,
    clearFussyData,
    loadDataList,
    loadFussyData,
    updateDTO,
    delMasData,
    getDTO,
  } = useStoreDataStructure(outsourceCheckSheetRequest)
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
  //     await outsourceCheckSheetRequest.delSlaveData(params)
  //   ).data
  //   if (res.code === 200) {
  //   } else {
  //     setErrorToStore(res)
  //     return Promise.reject()
  //   }
  // }

  const getByBarcode = async (params: { barcode?: string; [property: string]: any }) => {
    const res: InfoResponse<OutsourceInBound> = (
      await outsourceCheckSheetRequest.getByBarcode(params)
    ).data
    if (res.code === 200) {
      return Promise.resolve(res.data)
    } else if (res.code === 505) {
      return Promise.reject(res.message)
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
    const res: ArrayDataResponse<OutsourceOrderDtl> = (
      await outsourceCheckSheetRequest.getSizeList(params)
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
  //     await outsourceCheckSheetRequest.getPrintData(params)
  //   ).data
  //   if (res.code === 200) {
  //     return Promise.resolve(res.data)
  //   } else {
  //     setErrorToStore(res)
  //     return Promise.reject()
  //   }
  // }

  const invalidMasData = async (params: { idList: string[] }) => {
    const res: CommonResponse = (await outsourceCheckSheetRequest.invalidMasData(params)).data
    if (res.code === 200) {
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  const audit = async (params: AuditRequestParams) => {
    const res: CommonResponse = (await outsourceCheckSheetRequest.audit(params)).data
    if (res.code === 200) {
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  const typeAttr = computed(() => ({
    '1': '染色',
    '2': '印花',
    '3': '缝制',
    '4': '织造',
    '5': '原辅料',
  }))
  const typeAttrMap = computed(() => objectToMap(typeAttr.value))
  const typeAttrOptions = computed(() => mapToArray(typeAttrMap.value))

  const editDTO = async (params: OutsourceCheckSheetRequestParams[]) => {
    const res: ArrayDataResponse<OutsourceCheckSheet> = (
      await outsourceCheckSheetRequest.edit(params)
    )?.data
    if (res.code === 200) {
      return Promise.resolve(res.data)
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  const createDTO = async (params: OutsourceCheckSheetRequestParams[]) => {
    const res: ArrayDataResponse<OutsourceCheckSheet> = (
      await outsourceCheckSheetRequest.edit(params)
    )?.data
    if (res.code === 200) {
      return Promise.resolve(res.data)
    } else {
      setErrorToStore(res)
      return Promise.reject()
    }
  }

  const decideType = computed(() => ({
    '1': '不良品',
    '2': '次品',
    '3': '染色返工',
    '4': '织造返工',
  }))
  const decideTypeMap = computed(() => objectToMap(decideType.value))
  const decideTypeOptions = computed(() => mapToArray(decideTypeMap.value))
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
    // delSlaveData,
    audit,
    // verificationStatusOptions,
    // verificationStatusMap,
    invalidMasData,
    // getProduceOrderList,
    getByBarcode,
    decideTypeMap,
    decideTypeOptions,
    getSizeList,
    typeAttrMap,
    typeAttrOptions
  }
})
