import { useStorePlainStructure } from '@/lib/composable'
import { proofingFrontOutputRequest } from '@/lib/requests'
import { defineStore } from 'pinia'

export const useProduceProdYieldStore = defineStore('produce-prod-yield', () => {
  const {
    data,
    loadDataList,
  } = useStorePlainStructure(proofingFrontOutputRequest)

  return {
    storeListData: data,
    loadDataList,
  }
})
