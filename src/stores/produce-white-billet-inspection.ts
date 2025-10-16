// import { ENUM_MENU_ID } from '@/lib/consts'
import { useStoreDataStructure } from '@/lib/composable'
import { produceWhiteBilletInspectionRequest } from '@/lib/requests'
import { defineStore } from 'pinia'
// import { useI18n } from 'vue-i18n'

export const useProduceWhiteBilletInspectionStore = defineStore(
  'produce-white-billet-inspection',
  () => {
    // const { t } = useI18n()
    const {
      data,
      searchedData,
      loadDataList,
      loadFussyData,
      createDTO,
      editDTO,
      updateDTO,
      getDTO,
      delMasData,
      clearFussyData,
    } = useStoreDataStructure(produceWhiteBilletInspectionRequest)

    const invalidMasData = async (params: { idList: string[] }) => {
      const res: CommonResponse = (
        await produceWhiteBilletInspectionRequest.invalidMasData(params)
      ).data
      if (res.code === 200) {
      } else {
        return Promise.reject(res.message)
      }
    }

    const getByBarcode = async (params: {
      weavingBarcode?: string
      compId?: string
      deptId?: string
      qltStdId?: string
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      [property: string]: any
    }) => {
      const res: ArrayDataResponse<ProduceWhiteBilletInspection> = (
        await produceWhiteBilletInspectionRequest.getByBarcode(params)
      ).data
      if (res.code === 200) {
        return Promise.resolve(res.data)
      } else {
        return Promise.reject(res.message)
      }
    }

    const audit = async (params: AuditRequestParams) => {
      const res: CommonResponse = (
        await produceWhiteBilletInspectionRequest.audit(params)
      ).data
      if (res.code === 200) {
      } else {
        return Promise.reject(res.message)
      }
    }

    return {
      storeListData: data,
      loadDataList,
      createDTO,
      editDTO,
      getDTO,
      delMasData,
      updateDTO,
      loadFussyData,
      searchedData,
      clearFussyData,
      audit,
      getByBarcode,
      invalidMasData,
    }
  },
)
