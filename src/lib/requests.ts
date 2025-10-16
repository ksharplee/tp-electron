import apiClient from '@/plugins/axios'
import type { RowData } from 'naive-ui/es/data-table/src/interface'
import {
  auxiliaryStitchNumberUrl,
  auxiliaryWorkGroupUrl,
  baseCommentUrl,
  systemDateUrl,
  proofingMasterComparisonUrl,
  systemLoggingUrl,
  systemLoginLogUrl,
  systemCurrentDateUrl,
  produceTaskBillUrl,
  assignedCenterUrl,
  authUrl,
  auxiliaryMachineSizeUrl,
  auxiliaryMachineTypeUrl,
  auxiliaryMachineUrl,
  auxiliaryTerminalDeviceUrl,
  baseCupSizeUrl,
  baseCurrencyUrl,
  baseEmpExpertiseUrl,
  baseMonthlySamplePayUrl,
  basePositionUrl,
  baseTechnicalExpertiseUrl,
  baseWarehouseUrl,
  billConfigUrl,
  billTypeUrl,
  classUrl,
  componentsSettingUrl,
  correspondentManagementUrl,
  departmentProcessUrl,
  departmentUrl,
  employeeResignationUrl,
  examineInventoryUrl,
  fileStorageUrl,
  humanEducationUrl,
  humanEmployeeUrl,
  humanNationUrl,
  machineRegionUrl,
  machineSchedulingUrl,
  materialBasColorNumberUrl,
  materialBasColorSystemUrl,
  materialBasItemCategoryUrl,
  materialBasPartsUrl,
  materialBasStyleUrl,
  materialBatchNumberUrl,
  materialColorUrl,
  materialFontUrl,
  materialProductAndSupplyUrl,
  materialProgramUrl,
  materialSizeRuleUrl,
  materialSizeUrl,
  materialSpecUrl,
  materialTwistUrl,
  materialUnitUrl,
  orderPaymentUrl,
  orderSaleUrl,
  orderTypeUrl,
  organizationUrl,
  outsourceCheckReworkUrl,
  outsourceCheckSheetUrl,
  outsourceDyeProgressUrl,
  outsourceInBoundMaterialUrl,
  outsourceInBoundOutBoundUrl,
  outsourceInBoundUrl,
  outsourceIncomingMaterialProcessingInBoundUrl,
  outsourceIncomingMaterialProcessingOrderMaterialUrl,
  outsourceIncomingMaterialProcessingOrderUrl,
  outsourceIncomingMaterialProcessingOutBoundUrl,
  outsourceIncomingMaterialProcessingTypeUrl,
  outsourceMaterialOrderUrl,
  outsourceOrderInBoundUrl,
  outsourceOrderOutBoundUrl,
  outsourceOrderUrl,
  outsourceOutBoundMaterialUrl,
  outsourceOutBoundUrl,
  outsourceProcessingPriceUrl,
  outsourceTypeUrl,
  prodSupplementaryOrderUrl,
  prodTaskSelectTaskListUrl,
  produceHandoverUrl,
  produceInspectionItemUrl,
  produceIssuingUrl,
  produceMachinePatrolPlanUrl,
  produceMachinePatrolRegisterUrl,
  produceMachineRepairUrl,
  produceMaterialBomModifyUrl,
  produceOrderWeavingPriceUrl,
  produceOrderWithItemUrl,
  producePackagingCardIssuingUrl,
  produceProcedureRfidCardUrl,
  produceProcessFlowSubUrl,
  produceProcessFlowUrl,
  produceProcessNodeUrl,
  produceProcessTypeUrl,
  produceProcessUrl,
  produceQualityInspectionTypeUrl,
  produceQualityInspectionUrl,
  produceScheduleDyeUrl,
  produceScheduleMaterialRequireConfirmUrl,
  produceScheduleReceiveMaterialUrl,
  produceSchedulingAdjustmentUrl,
  produceSchedulingProductionUrl,
  produceSchedulingUrl,
  produceSewingIssuingUrl,
  produceSewingReworkUrl,
  produceSewingSchedulingCompletionUrl,
  produceSewingSchedulingUrl,
  produceSewingSheetUrl,
  produceStampIssueCardUrl,
  produceStampYieldUrl,
  produceTaskItemUrl,
  produceTechDyeingUrl,
  produceTechLevelUrl,
  produceTurnoverUrl,
  produceWeavingClassUrl,
  produceWeavingDeliveryUrl,
  produceWeavingIssueCardUrl,
  produceWeavingPatrolUrl,
  produceWeavingProcessPriceAdjustmentUrl,
  produceWeavingProcessPriceUrl,
  produceWeavingYieldSalaryUrl,
  produceWeavingYieldUrl,
  produceWhiteBilletInspectionUrl,
  produceWhiteBlankUrl,
  produceYieldUrl,
  proofingApplyUrl,
  proofingBackActionRecordUrl,
  proofingBackOutputUrl,
  proofingBackQualityUrl,
  proofingBackReportUrl,
  proofingBackUrl,
  proofingBomPackUrl,
  proofingBomSubsidiaryUrl,
  proofingBomUrl,
  proofingClothingPartUrl,
  proofingDyeCheckReportUrl,
  proofingDyeEmitComparisonUrl,
  proofingDyeInReportUrl,
  proofingDyeOutReportUrl,
  proofingDyeRecoveryComparisonUrl,
  proofingDyeUrl,
  proofingFrontBomUrl,
  proofingFrontEmissionUrl,
  proofingFrontOutputUrl,
  proofingFrontWeavingPriceUrl,
  proofingIssuingUrl,
  proofingLoomCheckUrl,
  proofingMachineSchedulingPlanUrl,
  proofingMachineSchedulingUrl,
  proofingMasterUrl,
  proofingNodeUrl,
  proofingPreSampleStatisticsUrl,
  proofingProcessPriceUrl,
  proofingProcessUrl,
  proofingProgressTrackingUrl,
  proofingProgressUrl,
  proofingSampleCountStatisticsUrl,
  proofingStyleUrl,
  proofingSummaryIssuingUrl,
  proofingTypeUrl,
  proofingWeavingReportUrl,
  proofingWhiteBilletInspectionUrl,
  proofingWhiteBilletUrl,
  proofingYieldUrl,
  propertyBorrowUrl,
  propertyCardUrl,
  propertyCategoryUrl,
  propertyDepartmentUrl,
  propertyInternalDeployUrl,
  propertyMaintainRecordUrl,
  propertyPollingRecordUrl,
  propertyReceiveUrl,
  propertyScrapeUrl,
  propertyStockUrl,
  propertyUsageUrl,
  propertyWareHousingRegisterUrl,
  purchaseInBoundRewindSummaryUrl,
  purchaseInBoundVerifySheetUrl,
  purchaseInBoundVerifyUrl,
  purchaseMaterialOrderUrl,
  purchaseMaterialPlanUrl,
  purchaseOrderForQualityInspectionUrl,
  purchaseOrderModifyUrl,
  purchaseWarehouseUrl,
  qualityFlawTypeUrl,
  qualityInspectionTemplateUrl,
  qualityIqcInBoundInspectionUrl,
  qualityOqcOutBoundInspectionUrl,
  roomCheckInUrl,
  roomCheckOutUrl,
  roomExpenseUrl,
  roomFloorUrl,
  roomInfoUrl,
  roomSanitationUrl,
  roomTypeUrl,
  saleOrderForQualityInspectionUrl,
  scheduleProduceBomUrl,
  scheduleProduceExcipientBomUrl,
  scheduleProduceOrderUrl,
  scheduleProducePackingBomUrl,
  scheduleProduceTaskUrl,
  sewingSchedulingIssuingSummaryUrl,
  sysApprovalUrl,
  sysDocPrefixUrl,
  sysGlobalSettingUrl,
  systemHelpManualUrl,
  systemItemTypeUrl,
  systemMenuUrl,
  systemNotificationUrl,
  systemOrderThrowingUrl,
  systemParameterUrl,
  systemPrintTempUrl,
  systemRoleUrl,
  systemSupplementaryThrowingUrl,
  userMenuSettingUrl,
  userUrl,
  warehouseBoundTypeUrl,
  warehouseDeployInBoundOutBoundVerifyUrl,
  warehouseInboundComprehensiveSummaryUrl,
  warehouseInBoundDeliverReturnsUrl,
  warehouseInBoundDeployUrl,
  warehouseInBoundFinishedProductUrl,
  warehouseInBoundOtherUrl,
  warehouseInBoundPurchaseUrl,
  warehouseInBoundWorkshopRejectionUrl,
  warehouseLocationDeployRecordUrl,
  warehouseLocationInBoundRecordUrl,
  warehouseLocationOutBoundRecordUrl,
  warehouseLocationTypeUrl,
  warehouseLocationUrl,
  warehouseMaterialBarcodeSourceUrl,
  warehouseMaterialBarcodeUrl,
  warehouseOutboundComprehensiveSummaryUrl,
  warehouseOutBoundDeliverUrl,
  warehouseOutBoundDeployUrl,
  warehouseOutBoundOtherUrl,
  warehouseOutBoundPurchaseReturnsUrl,
  warehouseOutBoundWorkshopPickupUrl,
  warehouseRdsSummaryUrl,
  warehouseStockInitialUrl,
  warehouseWorkshopPickupShortageSummaryUrl,
  weavingMachineSchedulingUrl,
  weavingRatioUrl,
  weavingTypePriceUrl,
  workOrderUrl,
  workshopPickupRewindSummaryUrl,
} from './apis'

export const produceTaskBillRequest: BaseCommonRequest<
  ProduceTaskBill,
  Partial<ProduceTaskBill>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceTaskBillUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceTaskBillUrl.search, query),
}

export const systemDateRequest = {
  getDate: () => apiClient.get(systemDateUrl.date),
}

export const systemItemTypeRequest: BaseCommonRequest<SystemItemType, Partial<SystemItemType>> = {
  getList: (query: PagedRequestQuery) => apiClient.get(systemItemTypeUrl.list, { params: query }),
  search: (query: PagedRequestQuery) => apiClient.get(systemItemTypeUrl.list, { params: query }),
}

export const userMenuSettingRequest = {
  getList: () => apiClient.post(userMenuSettingUrl.list),
  save: (params: { idList: string[] }) => apiClient.post(userMenuSettingUrl.save, params),
  delMasData: (params: { id: string }) => apiClient.post(userMenuSettingUrl.delMasData, params),
}

export const systemUnreadNotificationRequest: CommonRequest<
  SystemNotification,
  Partial<SystemNotification>
> = {
  getList: () => apiClient.post(systemNotificationUrl.findUnreadNotification),
  search: () => apiClient.post(systemNotificationUrl.findUnreadNotification),
  create: (params: Partial<ProduceScheduling>) =>
    apiClient.post(systemNotificationUrl.create, params),
  edit: (params: Partial<ProduceScheduling>) => apiClient.post(systemNotificationUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(systemNotificationUrl.detail, params),
}

export const workOrderRequest: CommonRequest<WorkOrder, Partial<WorkOrder>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(workOrderUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(workOrderUrl.list, query),
  create: (params: Partial<WorkOrder>) => apiClient.post(workOrderUrl.create, params),
  edit: (params: Partial<WorkOrder>) => apiClient.post(workOrderUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(workOrderUrl.detail, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(workOrderUrl.delete, params),
  submitFeedback: (params: { id: string; feedbackDespt?: string }) =>
    apiClient.post(workOrderUrl.feedback, params),
}

export const produceSchedulingRequest: CommonRequest<
  ProduceScheduling,
  ProduceSchedulingRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceSchedulingUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceSchedulingUrl.search, query),
  create: (params: ProduceSchedulingRequestParams) =>
    apiClient.post(produceSchedulingUrl.create, params),
  edit: (params: ProduceSchedulingRequestParams) =>
    apiClient.post(produceSchedulingUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(produceSchedulingUrl.detail, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSchedulingUrl.delMasData, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceSchedulingUrl.audit, params),
  produceTaskBills: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(produceSchedulingUrl.produceTaskBills, query),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSchedulingUrl.invalidMasData, params),
}

export const baseMonthlySamplePayRequest: CommonRequest<
  BaseMonthlySamplePay,
  BaseMonthlySamplePayRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(baseMonthlySamplePayUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(baseMonthlySamplePayUrl.search, query),
  create: (params: BaseMonthlySamplePayRequestParams) =>
    apiClient.post(baseMonthlySamplePayUrl.create, params),
  edit: (params: BaseMonthlySamplePayRequestParams) =>
    apiClient.post(baseMonthlySamplePayUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(baseMonthlySamplePayUrl.detail, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(baseMonthlySamplePayUrl.delMasData, params),
  audit: (params: AuditRequestParams) => apiClient.post(baseMonthlySamplePayUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(baseMonthlySamplePayUrl.invalidMasData, params),
}

export const purchaseOrderModifyRequest: CommonRequest<
  PurchaseOrderModify,
  PurchaseOrderModifyRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(purchaseOrderModifyUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(purchaseOrderModifyUrl.search, query),
  create: (params: PurchaseOrderModifyRequestParams) =>
    apiClient.post(purchaseOrderModifyUrl.create, params),
  edit: (params: PurchaseOrderModifyRequestParams) =>
    apiClient.post(purchaseOrderModifyUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(purchaseOrderModifyUrl.detail, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(purchaseOrderModifyUrl.delMasData, params),
  audit: (params: AuditRequestParams) => apiClient.post(purchaseOrderModifyUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(purchaseOrderModifyUrl.invalidMasData, params),
}

export const produceSchedulingProductionRequest: CommonRequest<
  ProduceScheduling,
  ProduceSchedulingRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceSchedulingProductionUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceSchedulingProductionUrl.search, query),
  create: (params: ProduceSchedulingRequestParams) =>
    apiClient.post(produceSchedulingProductionUrl.create, params),
  saveExamine: (params: ProduceSchedulingRequestParams) =>
    apiClient.post(produceSchedulingProductionUrl.saveExamine, params),
  edit: (params: ProduceSchedulingRequestParams) =>
    apiClient.post(produceSchedulingProductionUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(produceSchedulingProductionUrl.detail, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSchedulingProductionUrl.delMasData, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(produceSchedulingProductionUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSchedulingProductionUrl.invalidMasData, params),
  produceTaskBills: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(produceSchedulingProductionUrl.produceTaskBills, query),
}

export const machineSchedulingCallProduceOrderRequest: BaseCommonRequest<
  ProduceSchedulingDtlTransformed,
  Partial<ProduceSchedulingDtlTransformed>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(machineSchedulingUrl.produceSchedulingDtls, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(machineSchedulingUrl.produceSchedulingDtls, query),
}

export const produceWeavingYieldRequest: BaseCommonRequest<
  ProduceWeavingYield,
  Partial<ProduceWeavingYield>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceWeavingYieldUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceWeavingYieldUrl.list, query),
}

export const produceWeavingYieldSalaryRequest: BaseCommonRequest<
  ProduceWeavingYieldSalary,
  Partial<ProduceWeavingYieldSalary>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceWeavingYieldSalaryUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceWeavingYieldSalaryUrl.list, query),
}

export const machineSchedulingCallProdSchedulingListRequest: BaseCommonRequest<
  ProduceSchedulingDtlTransformed,
  Partial<ProduceSchedulingDtlTransformed>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(machineSchedulingUrl.callProdschedulingList, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(machineSchedulingUrl.callProdschedulingList, query),
}

export const machineSchedulingCallProdSchedulingSizeCrossListRequest: BaseCommonRequest<
  ProduceSchedulingDtlTransformed,
  Partial<ProduceSchedulingDtlTransformed>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(machineSchedulingUrl.callProdschedulingSizeCrossList, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(machineSchedulingUrl.callProdschedulingSizeCrossList, query),
}

export const proofingMachineSchedulingCallSchedulingListRequest: BaseCommonRequest<
  ProduceSchedulingDtlTransformed,
  Partial<ProduceSchedulingDtlTransformed>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(proofingMachineSchedulingUrl.callProdschedulingList, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(proofingMachineSchedulingUrl.callProdschedulingList, query),
}

export const machineSchedulingEditHistoryRequest: BaseCommonRequest<
  ProduceSchedulingDtlTransformed,
  Partial<ProduceSchedulingDtlTransformed>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(machineSchedulingUrl.editHistory, query),
  search: (query: PagedRequestQuery) => apiClient.post(machineSchedulingUrl.editHistory, query),
}

export const weavingProcessPriceProgramRequest: BaseCommonRequest<
  { id: string; code: string; name: string },
  Partial<{ id: string; code: string; name: string }>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(produceWeavingProcessPriceUrl.getProgramList, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceWeavingProcessPriceUrl.getProgramList, query),
}

export const produceSchedulingProductionDtlRequest: BaseCommonRequest<
  ProduceSchedulingDtl,
  Partial<ProduceSchedulingDtl>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(produceSchedulingAdjustmentUrl.callProduceSchedulingProduction, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceSchedulingAdjustmentUrl.callProduceSchedulingProduction, query),
}

export const machineSelectionForSchedulingRequest: BaseCommonRequest<
  AuxiliaryMachine,
  Partial<AuxiliaryMachine>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(machineSchedulingUrl.callWeavingMachineSchedule, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(machineSchedulingUrl.callWeavingMachineSchedule, query),
}

export const machineSchedulingRequest: CommonRequest<
  ProduceScheduling,
  Partial<ProduceScheduling>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(machineSchedulingUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(machineSchedulingUrl.search, query),
  create: (params: Partial<ProduceScheduling>) =>
    apiClient.post(machineSchedulingUrl.create, params),
  edit: (params: Partial<ProduceScheduling>) => apiClient.post(machineSchedulingUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(machineSchedulingUrl.detail, params),
  produceSchedulingDtls: (query: PagedRequestQuery) =>
    apiClient.post(machineSchedulingUrl.produceSchedulingDtls, query),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(machineSchedulingUrl.delMasData, params),
  getPrintData: (params: { idList: string[] }) =>
    apiClient.post(machineSchedulingUrl.getPrintData, params),
  printRecord: (params: { idList: string[] }) =>
    apiClient.post(machineSchedulingUrl.printRecord, params),
  audit: (params: AuditRequestParams) => apiClient.post(machineSchedulingUrl.audit, params),
  editDetail: (params: { id: string }) => apiClient.post(machineSchedulingUrl.editDetail, params),
  callWeavingMachineSchedule: (params: KeyValuePair) =>
    apiClient.post(machineSchedulingUrl.callWeavingMachineSchedule, params),
}

export const proofingMachineSchedulingPlanRequest: CommonRequest<
  ProduceScheduling,
  Partial<ProduceScheduling>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(proofingMachineSchedulingPlanUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(proofingMachineSchedulingPlanUrl.search, query),
  create: (params: Partial<ProduceScheduling>) =>
    apiClient.post(proofingMachineSchedulingPlanUrl.create, params),
  edit: (params: Partial<ProduceScheduling>) =>
    apiClient.post(proofingMachineSchedulingPlanUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(proofingMachineSchedulingPlanUrl.detail, params),
  produceSchedulingDtls: (query: PagedRequestQuery) =>
    apiClient.post(proofingMachineSchedulingPlanUrl.produceSchedulingDtls, query),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingMachineSchedulingPlanUrl.delMasData, params),
  printRecord: (params: { idList: string[] }) =>
    apiClient.post(proofingMachineSchedulingPlanUrl.printRecord, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(proofingMachineSchedulingPlanUrl.audit, params),
  editDetail: (params: { id: string }) =>
    apiClient.post(proofingMachineSchedulingPlanUrl.editDetail, params),
}

export const produceSchedulingAdjustmentRequest: CommonRequest<
  ProduceSchedulingAdjustment,
  Partial<ProduceSchedulingAdjustment>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceSchedulingAdjustmentUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceSchedulingAdjustmentUrl.search, query),
  create: (params: Partial<ProduceSchedulingAdjustment>) =>
    apiClient.post(produceSchedulingAdjustmentUrl.create, params),
  edit: (params: Partial<ProduceSchedulingAdjustment>) =>
    apiClient.post(produceSchedulingAdjustmentUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(produceSchedulingAdjustmentUrl.detail, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSchedulingAdjustmentUrl.delMasData, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(produceSchedulingAdjustmentUrl.audit, params),
}

export const sysDocPrefixRequest: CommonRequest<SysDocPrefix, SysDocPrefixRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(sysDocPrefixUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(sysDocPrefixUrl.search, query),
  create: (params: SysDocPrefixRequestParams) => apiClient.post(sysDocPrefixUrl.create, params),
  edit: (params: SysDocPrefixRequestParams) => apiClient.post(sysDocPrefixUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(sysDocPrefixUrl.detail, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(sysDocPrefixUrl.delMasData, params),
  delSlaveData: (params: { idList: string[] }) =>
    apiClient.post(sysDocPrefixUrl.delSlaveData, params),
  audit: (params: AuditRequestParams) => apiClient.post(sysDocPrefixUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(sysDocPrefixUrl.invalidMasData, params),
}

export const prodSupplementaryOrderRequest: CommonRequest<
  ProduceSupplementaryOrder,
  ProduceSupplementaryOrderRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(prodSupplementaryOrderUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(prodSupplementaryOrderUrl.search, query),
  create: (params: ProduceSupplementaryOrderRequestParams) =>
    apiClient.post(prodSupplementaryOrderUrl.create, params),
  edit: (params: ProduceSupplementaryOrderRequestParams) =>
    apiClient.post(prodSupplementaryOrderUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(prodSupplementaryOrderUrl.detail, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(prodSupplementaryOrderUrl.delMasData, params),
  audit: (params: AuditRequestParams) => apiClient.post(prodSupplementaryOrderUrl.audit, params),
  produceTaskBills: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(prodSupplementaryOrderUrl.produceTaskBills, query),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(prodSupplementaryOrderUrl.invalidMasData, params),
}

export const produceTaskItemRequest: BaseCommonRequest<
  ProduceTaskItem,
  Partial<ProduceTaskItem>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceTaskItemUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceTaskItemUrl.search, query),
}

export const roomDepositRequest: BaseCommonRequest<RoomCheckIn, Partial<RoomCheckIn>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(roomCheckInUrl.depositList, query),
  search: (query: PagedRequestQuery) => apiClient.post(roomCheckInUrl.depositList, query),
}

export const examineInventoryRequest: BaseCommonRequest<
  ExamineInventory,
  Partial<ExamineInventory>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(examineInventoryUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(examineInventoryUrl.search, query),
}

export const produceOrderWithItemRequest: BaseCommonRequest<ProduceOrder, Partial<ProduceOrder>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceOrderWithItemUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceOrderWithItemUrl.search, query),
}

export const produceTaskForSewingSchedulingRequest: BaseCommonRequest<
  ProduceTaskDtl,
  Partial<ProduceTaskDtl>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(produceSewingSchedulingUrl.getProduceTask, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceSewingSchedulingUrl.getProduceTask, query),
}

export const materialSupplyCategoryThrowingListRequest: BaseCommonRequest<
  SystemOrderThrowing,
  Partial<SystemOrderThrowing>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(materialBasItemCategoryUrl.throwingList, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(materialBasItemCategoryUrl.throwingList, query),
}

export const weavingDeliveryDailySummaryListRequest: BaseCommonRequest<
  ProduceWeavingDelivery,
  Partial<ProduceWeavingDelivery>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(produceWeavingDeliveryUrl.dailySummary, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceWeavingDeliveryUrl.dailySummary, query),
}

export const propertyStockRequest: BaseCommonRequest<PropertyStock, Partial<PropertyStock>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(propertyStockUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(propertyStockUrl.search, query),
}

export const warehouseMaterialBarcodeSourceRequest: BaseCommonRequest<
  WarehouseMaterialBarcodeSource,
  Partial<WarehouseMaterialBarcodeSource>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseMaterialBarcodeSourceUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseMaterialBarcodeSourceUrl.search, query),
}

export const billTypeRequest: BaseCommonRequest<BillType, Partial<BillType>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(billTypeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(billTypeUrl.search, query),
}

export const scheduleProduceTaskRequest: CommonRequest<
  ScheduleProduceTaskDTO,
  ScheduleProduceTaskDTORequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(scheduleProduceTaskUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(scheduleProduceTaskUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(scheduleProduceTaskUrl.detail, params),
  create: (params: ScheduleProduceTaskDTORequestParams) =>
    apiClient.post(scheduleProduceTaskUrl.create, params),
  edit: (params: ScheduleProduceTaskDTORequestParams) =>
    apiClient.post(scheduleProduceTaskUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(scheduleProduceTaskUrl.delMasData, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceTaskUrl.delSlaveData, params),
  updateParams: (params: { masId: string; prodType: string }) =>
    apiClient.post(scheduleProduceTaskUrl.updateParams, params),
  calculateDyeWorkSection: (params: { masId: string; prodType: string }) =>
    apiClient.post(scheduleProduceTaskUrl.calculateDyeWorkSection, params),
  calculateFrontWayWorkSection: (params: { masId: string; prodType: string | number }) =>
    apiClient.post(scheduleProduceTaskUrl.calculateFrontWayWorkSection, params),
  delDyeWorkSection: (params: { masId: string; workSection: string | number }) =>
    apiClient.post(scheduleProduceTaskUrl.delDyeWorkSection, params),
  delFrontWayWorkSection: (params: { masId: string; workSection: string | number }) =>
    apiClient.post(scheduleProduceTaskUrl.delFrontWayWorkSection, params),
  recordList: (params: { id: string; menuId: string }) =>
    apiClient.post(scheduleProduceTaskUrl.recordList, params),
  audit: (params: AuditRequestParams) => apiClient.post(scheduleProduceTaskUrl.audit, params),
  findTaskSchedulingRecord: (params: { id: string; prodOrderId: string }) =>
    apiClient.post(scheduleProduceTaskUrl.findTaskSchedulingRecord, params),
  setFinished: (params: { idList: string[]; finishFlag: string }) =>
    apiClient.post(scheduleProduceTaskUrl.setFinished, params),
  selectProdScheduDtl: (params: ScheduleProduceTaskDTORequestParams) =>
    apiClient.post(scheduleProduceTaskUrl.selectProdScheduDtl, params),
  materialRequireConfigPrint: (params: { id: string }) =>
    apiClient.post(scheduleProduceTaskUrl.materialRequireConfigPrint, params),
}

export const produceIssuingRequest: CommonRequest<
  ScheduleProduceIssue,
  Partial<ScheduleProduceIssue>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceIssuingUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceIssuingUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(produceIssuingUrl.detail, params),
  getBatchDetail: (params: PagedRequestQuery & { pfApplyId: string }) =>
    apiClient.post(produceIssuingUrl.batchDetail, params),
  create: (params: ScheduleProduceIssue) => apiClient.post(produceIssuingUrl.create, params),
  edit: (params: ScheduleProduceIssue) => apiClient.post(produceIssuingUrl.edit, params),
  delSlaveData: (params: { idList: string[]; masId: string }) =>
    apiClient.post(produceIssuingUrl.delSlaveData, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(produceIssuingUrl.remove, params),
  cancleRfidInfo: (params: { id: string; rfidId: string; barcode?: string }) =>
    apiClient.post(produceIssuingUrl.cancleRfidInfo, params),
  issueCard: (params: { id: string; rfidId: string; barcode?: string }) =>
    apiClient.post(produceIssuingUrl.issueCard, params),
  nullifyRfidInfo: (params: { id: string; rfidId: string; barcode?: string }) =>
    apiClient.post(produceIssuingUrl.nullifyRfidInfo, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceIssuingUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(produceIssuingUrl.invalidMasData, params),
  recordList: (params: { id: string; menuId: string }) =>
    apiClient.post(produceIssuingUrl.recordList, params),
}

export const scheduleProduceOrderRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(scheduleProduceOrderUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(scheduleProduceOrderUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(scheduleProduceOrderUrl.detail, params),
  create: (params: OrderMainRequestParams) =>
    apiClient.post(scheduleProduceOrderUrl.mainSave, params),
  edit: (params: OrderSaveRequestParams) => apiClient.post(scheduleProduceOrderUrl.save, params),
  delSlave: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceOrderUrl.delSlave, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(scheduleProduceOrderUrl.delMas, params),
  audit: (params: AuditRequestParams) => apiClient.post(scheduleProduceOrderUrl.audit, params),
  itemDetail: (params: MaterialItemRequestParams) =>
    apiClient.post(scheduleProduceOrderUrl.itemDetail, params),
  setNullify: (params: { idList: string[] }) =>
    apiClient.post(scheduleProduceOrderUrl.setNullify, params),
  queryOrderList: (params: { menuId: string; orderNo?: string; itemCode?: string }) =>
    apiClient.post(scheduleProduceOrderUrl.queryOrderList, params),
  queryProofingApplyList: (params: { menuId: string; billNo?: string; sampGoodsNo?: string }) =>
    apiClient.post(scheduleProduceOrderUrl.queryProofingApplyList, params),
  getCurrDate: () => apiClient.get(scheduleProduceOrderUrl.getCurrDate),
  bomDetail: (params: { itemId: string; masId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.bomDetail, params),
  genWeavingRatio: (params: ProduceOrderBom) =>
    apiClient.post(scheduleProduceOrderUrl.genWeavingRatio, params),
  getDtlDetailWithBomByItem: (params: { itemId: string; masId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.getDtlDetailWithBomByItem, params),
  recordList: (params: { id: string; menuId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.recordList, params),
  findMftWeavingratios: (params: { itemId: string; masId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.findMftWeavingratios, params),
  findMftWeavingratiosDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(scheduleProduceOrderUrl.findMftWeavingratiosDetail, params),
  genMft: (params: { masId: string; itemId: string; dtlList: MuftPrgSizeCrossData[] }) =>
    apiClient.post(scheduleProduceOrderUrl.genMft, params),
  selectMftDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(scheduleProduceOrderUrl.selectMftDetail, params),
  selectMftListSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.selectMftListSizeCrossDetail, params),
  delMutf: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceOrderUrl.delMutf, params),
  mftingFindWeavingratios: (params: { itemId: string; masId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.mftingFindWeavingratios, params),
  mftingGenMft: (params: { masId: string; itemId: string; dtlList: MuftPrgSizeCrossData[] }) =>
    apiClient.post(scheduleProduceOrderUrl.mftingGenMft, params),
  mftingDelMutf: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceOrderUrl.mftingDelMutf, params),
  mftingSelectListSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.mftingSelectListSizeCrossDetail, params),
  mftingFindWeavingratiosDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(scheduleProduceOrderUrl.mftingFindWeavingratiosDetail, params),
  mftingSelectDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(scheduleProduceOrderUrl.mftingSelectDetail, params),
  selectLogoutWeight: (params: { itemId: string; masId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.selectLogoutWeight, params),
  selectNeedMateSizeCrossDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(scheduleProduceOrderUrl.selectNeedMateSizeCrossDetail, params),
  materialDosageGenData: (params: {
    masId: string
    itemId: string
    sizeCrossData: MuftPrgSizeCrossData[]
    sizeCrossMap: KeyValuePair
  }) => apiClient.post(scheduleProduceOrderUrl.materialDosageGenData, params),
  materialDosageSelectSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.materialDosageSelectSizeCrossDetail, params),
  selectSizeListByMasIdItem: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.selectSizeListByMasIdItem, params),
  selectColorListByMasIdItem: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.selectColorListByMasIdItem, params),
  excipientGenData: (params: ProducePackagingOrExcipient) =>
    apiClient.post(scheduleProduceOrderUrl.excipientGenData, params),
  excipientBomSelectSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.excipientBomSelectSizeCrossDetail, params),
  packagingGenData: (params: ProducePackagingOrExcipient) =>
    apiClient.post(scheduleProduceOrderUrl.packagingGenData, params),
  packagingBomSelectSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceOrderUrl.packagingBomSelectSizeCrossDetail, params),
  weavingRatioRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceOrderUrl.weavingRatioRemove, params),
  materialsUsageRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceOrderUrl.materialsUsageRemove, params),
  excipientRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceOrderUrl.excipientRemove, params),
  packagingRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceOrderUrl.packagingRemove, params),
}

export const scheduleProduceBomRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(scheduleProduceBomUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(scheduleProduceBomUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(scheduleProduceBomUrl.detail, params),
  create: (params: OrderMainRequestParams) =>
    apiClient.post(scheduleProduceBomUrl.mainSave, params),
  edit: (params: OrderSaveRequestParams) => apiClient.post(scheduleProduceBomUrl.save, params),
  delSlave: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceBomUrl.delSlave, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(scheduleProduceBomUrl.delMas, params),
  audit: (params: AuditRequestParams) => apiClient.post(scheduleProduceBomUrl.audit, params),
  itemDetail: (params: MaterialItemRequestParams) =>
    apiClient.post(scheduleProduceBomUrl.itemDetail, params),
  setNullify: (params: { masId: string }) =>
    apiClient.post(scheduleProduceBomUrl.setNullify, params),
  queryOrderList: (params: { menuId: string; orderNo?: string; itemCode?: string }) =>
    apiClient.post(scheduleProduceBomUrl.queryOrderList, params),
  queryProofingApplyList: (params: { menuId: string; billNo?: string; sampGoodsNo?: string }) =>
    apiClient.post(scheduleProduceBomUrl.queryProofingApplyList, params),
  getCurrDate: () => apiClient.get(scheduleProduceBomUrl.getCurrDate),
  bomDetail: (params: { itemId: string; masId: string }) =>
    apiClient.post(scheduleProduceBomUrl.bomDetail, params),
  genWeavingRatio: (params: ProduceOrderBom) =>
    apiClient.post(scheduleProduceBomUrl.genWeavingRatio, params),
  getDtlDetailWithBomByItem: (params: { itemId: string; masId: string }) =>
    apiClient.post(scheduleProduceBomUrl.getDtlDetailWithBomByItem, params),
  recordList: (params: { id: string; menuId: string }) =>
    apiClient.post(scheduleProduceBomUrl.recordList, params),
  findMftWeavingratios: (params: { itemId: string; masId: string }) =>
    apiClient.post(scheduleProduceBomUrl.findMftWeavingratios, params),
  findMftWeavingratiosDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(scheduleProduceBomUrl.findMftWeavingratiosDetail, params),
  genMft: (params: { masId: string; itemId: string; dtlList: MuftPrgSizeCrossData[] }) =>
    apiClient.post(scheduleProduceBomUrl.genMft, params),
  selectMftDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(scheduleProduceBomUrl.selectMftDetail, params),
  selectMftListSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceBomUrl.selectMftListSizeCrossDetail, params),
  delMutf: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceBomUrl.delMutf, params),
  mftingFindWeavingratios: (params: { itemId: string; masId: string }) =>
    apiClient.post(scheduleProduceBomUrl.mftingFindWeavingratios, params),
  mftingGenMft: (params: { masId: string; itemId: string; dtlList: MuftPrgSizeCrossData[] }) =>
    apiClient.post(scheduleProduceBomUrl.mftingGenMft, params),
  mftingDelMutf: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceBomUrl.mftingDelMutf, params),
  mftingSelectListSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceBomUrl.mftingSelectListSizeCrossDetail, params),
  mftingFindWeavingratiosDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(scheduleProduceBomUrl.mftingFindWeavingratiosDetail, params),
  mftingSelectDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(scheduleProduceBomUrl.mftingSelectDetail, params),
  selectLogoutWeight: (params: { itemId: string; masId: string }) =>
    apiClient.post(scheduleProduceBomUrl.selectLogoutWeight, params),
  selectNeedMateSizeCrossDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(scheduleProduceBomUrl.selectNeedMateSizeCrossDetail, params),
  materialDosageGenData: (params: {
    masId: string
    itemId: string
    sizeCrossData: MuftPrgSizeCrossData[]
    sizeCrossMap: KeyValuePair
  }) => apiClient.post(scheduleProduceBomUrl.materialDosageGenData, params),
  materialDosageSelectSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceBomUrl.materialDosageSelectSizeCrossDetail, params),
  selectSizeListByMasIdItem: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceBomUrl.selectSizeListByMasIdItem, params),
  selectColorListByMasIdItem: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceBomUrl.selectColorListByMasIdItem, params),
  excipientGenData: (params: ProducePackagingOrExcipient) =>
    apiClient.post(scheduleProduceBomUrl.excipientGenData, params),
  excipientBomSelectSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceBomUrl.excipientBomSelectSizeCrossDetail, params),
  packagingGenData: (params: ProducePackagingOrExcipient) =>
    apiClient.post(scheduleProduceBomUrl.packagingGenData, params),
  packagingBomSelectSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(scheduleProduceBomUrl.packagingBomSelectSizeCrossDetail, params),
  weavingRatioRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceBomUrl.weavingRatioRemove, params),
  materialsUsageRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceBomUrl.materialsUsageRemove, params),
  excipientRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceBomUrl.excipientRemove, params),
  packagingRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(scheduleProduceBomUrl.packagingRemove, params),
}

export const proofingFrontWeavingPriceRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingFrontWeavingPriceUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingFrontWeavingPriceUrl.search, query),
  getDetail: (params: { id: string }) =>
    apiClient.post(proofingFrontWeavingPriceUrl.detail, params),
  copy: (params: { id: string }) => apiClient.post(proofingFrontWeavingPriceUrl.copy, params),
  create: (params: OrderMainRequestParams) =>
    apiClient.post(proofingFrontWeavingPriceUrl.save, params),
  edit: (params: OrderSaveRequestParams) =>
    apiClient.post(proofingFrontWeavingPriceUrl.save, params),
}

export const produceOrderWeavingPriceRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceOrderWeavingPriceUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceOrderWeavingPriceUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(produceOrderWeavingPriceUrl.detail, params),
  copy: (params: { id: string }) => apiClient.post(produceOrderWeavingPriceUrl.copy, params),
  create: (params: OrderMainRequestParams) =>
    apiClient.post(produceOrderWeavingPriceUrl.save, params),
  edit: (params: OrderSaveRequestParams) =>
    apiClient.post(produceOrderWeavingPriceUrl.save, params),
}

export const proofingFrontBomRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingFrontBomUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingFrontBomUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingFrontBomUrl.detail, params),
  copyWholeBill: (params: { id: string }) =>
    apiClient.post(proofingFrontBomUrl.copyWholeBill, params),
  create: (params: OrderMainRequestParams) => apiClient.post(proofingFrontBomUrl.mainSave, params),
  edit: (params: OrderSaveRequestParams) => apiClient.post(proofingFrontBomUrl.save, params),
  delSlave: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingFrontBomUrl.delSlave, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(proofingFrontBomUrl.delMas, params),
  audit: (params: AuditRequestParams) => apiClient.post(proofingFrontBomUrl.audit, params),
  itemDetail: (params: MaterialItemRequestParams) =>
    apiClient.post(proofingFrontBomUrl.itemDetail, params),
  getPrintData: (params: { id: string }) =>
    apiClient.post(proofingFrontBomUrl.getPrintData, params),
  setNullify: (params: { idList: string[] }) =>
    apiClient.post(proofingFrontBomUrl.setNullify, params),
  selectSaleParts: (params: { id: string; itemId: string }) =>
    apiClient.post(proofingFrontBomUrl.selectSaleParts, params),
  queryOrderList: (params: { menuId: string; orderNo?: string; itemCode?: string }) =>
    apiClient.post(proofingFrontBomUrl.queryOrderList, params),
  queryProofingApplyList: (params: { menuId: string; billNo?: string; sampGoodsNo?: string }) =>
    apiClient.post(proofingFrontBomUrl.queryProofingApplyList, params),
  getCurrDate: () => apiClient.get(proofingFrontBomUrl.getCurrDate),
  bomDetail: (params: { itemId: string; masId: string }) =>
    apiClient.post(proofingFrontBomUrl.bomDetail, params),
  genWeavingRatio: (params: ProduceOrderBom) =>
    apiClient.post(proofingFrontBomUrl.genWeavingRatio, params),
  getDtlDetailWithBomByItem: (params: { itemId: string; masId: string }) =>
    apiClient.post(proofingFrontBomUrl.getDtlDetailWithBomByItem, params),
  recordList: (params: { id: string; menuId: string }) =>
    apiClient.post(proofingFrontBomUrl.recordList, params),
  findMftWeavingratios: (params: { itemId: string; masId: string }) =>
    apiClient.post(proofingFrontBomUrl.findMftWeavingratios, params),
  findMftWeavingratiosDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(proofingFrontBomUrl.findMftWeavingratiosDetail, params),
  genMft: (params: { masId: string; itemId: string; dtlList: MuftPrgSizeCrossData[] }) =>
    apiClient.post(proofingFrontBomUrl.genMft, params),
  selectMftDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(proofingFrontBomUrl.selectMftDetail, params),
  selectMftListSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(proofingFrontBomUrl.selectMftListSizeCrossDetail, params),
  delMutf: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingFrontBomUrl.delMutf, params),
  mftingFindWeavingratios: (params: { itemId: string; masId: string }) =>
    apiClient.post(proofingFrontBomUrl.mftingFindWeavingratios, params),
  mftingGenMft: (params: { masId: string; itemId: string; dtlList: MuftPrgSizeCrossData[] }) =>
    apiClient.post(proofingFrontBomUrl.mftingGenMft, params),
  mftingDelMutf: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingFrontBomUrl.mftingDelMutf, params),
  mftingSelectListSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(proofingFrontBomUrl.mftingSelectListSizeCrossDetail, params),
  mftingFindWeavingratiosDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(proofingFrontBomUrl.mftingFindWeavingratiosDetail, params),
  mftingSelectDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(proofingFrontBomUrl.mftingSelectDetail, params),
  selectLogoutWeight: (params: { itemId: string; masId: string }) =>
    apiClient.post(proofingFrontBomUrl.selectLogoutWeight, params),
  selectNeedMateSizeCrossDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(proofingFrontBomUrl.selectNeedMateSizeCrossDetail, params),
  materialDosageGenData: (params: {
    masId: string
    itemId: string
    sizeCrossData: MuftPrgSizeCrossData[]
    sizeCrossMap: KeyValuePair
  }) => apiClient.post(proofingFrontBomUrl.materialDosageGenData, params),
  materialDosageSelectSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(proofingFrontBomUrl.materialDosageSelectSizeCrossDetail, params),
  selectSizeListByMasIdItem: (params: { masId: string; itemId: string }) =>
    apiClient.post(proofingFrontBomUrl.selectSizeListByMasIdItem, params),
  selectColorListByMasIdItem: (params: { masId: string; itemId: string }) =>
    apiClient.post(proofingFrontBomUrl.selectColorListByMasIdItem, params),
  excipientGenData: (params: ProducePackagingOrExcipient) =>
    apiClient.post(proofingFrontBomUrl.excipientGenData, params),
  excipientBomSelectSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(proofingFrontBomUrl.excipientBomSelectSizeCrossDetail, params),
  packagingGenData: (params: ProducePackagingOrExcipient) =>
    apiClient.post(proofingFrontBomUrl.packagingGenData, params),
  packagingBomSelectSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(proofingFrontBomUrl.packagingBomSelectSizeCrossDetail, params),
  weavingRatioRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingFrontBomUrl.weavingRatioRemove, params),
  materialsUsageRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingFrontBomUrl.materialsUsageRemove, params),
  excipientRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingFrontBomUrl.excipientRemove, params),
  packagingRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingFrontBomUrl.packagingRemove, params),
  selectApplyMaker: (params: { patternMakerId: string }) =>
    apiClient.post(proofingFrontBomUrl.selectApplyMaker, params),
}

export const scheduleProduceExcipientBomRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(scheduleProduceExcipientBomUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(scheduleProduceExcipientBomUrl.search, query),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(scheduleProduceExcipientBomUrl.delMas, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(scheduleProduceExcipientBomUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(scheduleProduceExcipientBomUrl.invalidMasData, params),
  create: (params: OrderSaveRequestParams) =>
    apiClient.post(scheduleProduceExcipientBomUrl.save, params),
  edit: (params: OrderSaveRequestParams) =>
    apiClient.post(scheduleProduceExcipientBomUrl.save, params),
  findTaskDatas: (params: OrderSaveRequestParams) =>
    apiClient.post(scheduleProduceExcipientBomUrl.findTaskDatas, params),
  selectItemBomDetail: (params: { itemId: string; masId: string }) =>
    apiClient.post(scheduleProduceExcipientBomUrl.selectItemBomDetail, params),
  recordList: (params: { id: string; menuId: string }) =>
    apiClient.post(scheduleProduceExcipientBomUrl.recordList, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(scheduleProduceExcipientBomUrl.detail, params),
  findSaleDtlLst: (params: { id: string; menuId: string }) =>
    apiClient.post(scheduleProduceExcipientBomUrl.findSaleDtlLst, params),
}

export const scheduleProducePackingBomRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(scheduleProducePackingBomUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(scheduleProducePackingBomUrl.search, query),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(scheduleProducePackingBomUrl.delMas, params),
  audit: (params: AuditRequestParams) => apiClient.post(scheduleProducePackingBomUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(scheduleProducePackingBomUrl.invalidMasData, params),
  create: (params: OrderSaveRequestParams) =>
    apiClient.post(scheduleProducePackingBomUrl.save, params),
  edit: (params: OrderSaveRequestParams) =>
    apiClient.post(scheduleProducePackingBomUrl.save, params),
  findTaskDatas: (params: OrderSaveRequestParams) =>
    apiClient.post(scheduleProducePackingBomUrl.findTaskDatas, params),
  selectItemBomDetail: (params: { itemId: string; masId: string }) =>
    apiClient.post(scheduleProducePackingBomUrl.selectItemBomDetail, params),
  recordList: (params: { id: string; menuId: string }) =>
    apiClient.post(scheduleProducePackingBomUrl.recordList, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(scheduleProducePackingBomUrl.detail, params),
  findSaleDtlLst: (params: { id: string; menuId: string }) =>
    apiClient.post(scheduleProducePackingBomUrl.findSaleDtlLst, params),
}

export const sysApprovalRequest: CommonRequest<SysApprovalDto, SysApprovalDtoRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(sysApprovalUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(sysApprovalUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(sysApprovalUrl.detail, params),
  create: (params: SysApprovalDtoRequestParams) => apiClient.post(sysApprovalUrl.create, params),
  edit: (params: SysApprovalDtoRequestParams) => apiClient.post(sysApprovalUrl.edit, params),
  saveStep: (params: SysApprovalDtlDtoRequestParams) =>
    apiClient.post(sysApprovalUrl.saveStep, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(sysApprovalUrl.delMasData, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(sysApprovalUrl.delSlaveData, params),
  delSlaveStep: (params: { masId: string; idList: string[] }) =>
    apiClient.post(sysApprovalUrl.delSlaveStep, params),
  findDefaultApprovalUser: (query: FindApprovalUserRequestQuery) =>
    apiClient.post(sysApprovalUrl.findDefaultApprovalUser, query),
  getBillApprovalProcess: (query: {
    userId: string
    compId: string
    billId: string
    menuId: string
  }) => apiClient.post(sysApprovalUrl.getBillApprovalProcess, query),
  findBillApprovalRecord: (query: { billId: string; menuId: string }) =>
    apiClient.post(sysApprovalUrl.findBillApprovalRecord, query),
  // findDefaultAssigner: (query: {
  //   interactMode?: string
  //   deptPostUserIdLst?: SysApprovalDvDto[]
  // }) => apiClient.post(sysApprovalUrl.findDefaultAssigner, query),
}

export const systemApprovalUserRequest: BaseCommonRequest<SystemUser, SystemUserRequestParams> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(sysApprovalUrl.findDefaultApprovalUser, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(sysApprovalUrl.findDefaultApprovalUser, query),
}

export const systemApprovalDefaultAssignerRequest: BaseCommonRequest<
  SysApprovalDvDto,
  SysApprovalDvDtoRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(sysApprovalUrl.findDefaultAssigner, query),
  search: (query: PagedRequestQuery) => apiClient.post(sysApprovalUrl.findDefaultAssigner, query),
}

export const correspondentManagementRequest: CommonRequest<
  CorrespondentCustomer,
  CorrespondentCustomerRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(correspondentManagementUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(correspondentManagementUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(correspondentManagementUrl.detail, params),
  create: (params: CorrespondentCustomerRequestParams) =>
    apiClient.post(correspondentManagementUrl.create, params),
  edit: (params: CorrespondentCustomerRequestParams) =>
    apiClient.post(correspondentManagementUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(correspondentManagementUrl.delMasData, params),
  getTypes: () => apiClient.get(correspondentManagementUrl.type),
  getCurrency: () => apiClient.get(correspondentManagementUrl.currency),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(correspondentManagementUrl.updateStatus, params),
  getCustomerTemplate: () =>
    apiClient.post(correspondentManagementUrl.customerTemplate, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importCustomerData: (formData: FormData) =>
    apiClient.post(correspondentManagementUrl.customerImport, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportCustomerData: (query: PagedRequestQuery) =>
    apiClient.post(correspondentManagementUrl.customerExport, query, {
      responseType: 'blob',
    }),
  getSupplierTemplate: () =>
    apiClient.post(correspondentManagementUrl.supplierTemplate, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importSupplierData: (formData: FormData) =>
    apiClient.post(correspondentManagementUrl.supplierImport, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportSupplierData: (query: PagedRequestQuery) =>
    apiClient.post(correspondentManagementUrl.supplierExport, query, {
      responseType: 'blob',
    }),
  scheduList: (query: PagedRequestQuery) =>
    apiClient.post(correspondentManagementUrl.scheduList, query),
}

export const systemNotificationRequest: CommonRequest<
  SystemNotification,
  Partial<SystemNotification>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(systemNotificationUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(systemNotificationUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(systemNotificationUrl.detail, params),
  create: (params: Partial<SystemNotification>) =>
    apiClient.post(systemNotificationUrl.create, params),
  edit: (params: Partial<SystemNotification>) => apiClient.post(systemNotificationUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(systemNotificationUrl.updateStatus, params),
}

export const proofingClothingPartRequest: CommonRequest<
  ProofingClothingPart,
  Partial<ProofingClothingPart>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingClothingPartUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingClothingPartUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingClothingPartUrl.detail, params),
  create: (params: Partial<ProofingClothingPart>) =>
    apiClient.post(proofingClothingPartUrl.create, params),
  edit: (params: Partial<ProofingClothingPart>) =>
    apiClient.post(proofingClothingPartUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingClothingPartUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(proofingClothingPartUrl.updateStatus, params),
  getTemplate: () =>
    apiClient.post(proofingClothingPartUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(proofingClothingPartUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(proofingClothingPartUrl.export, query, {
      responseType: 'blob',
    }),
}

export const departmentProcessRequest: CommonRequest<
  DepartmentProcess,
  Partial<DepartmentProcess>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(departmentProcessUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(departmentProcessUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(departmentProcessUrl.detail, params),
  create: (params: Partial<DepartmentProcess>) =>
    apiClient.post(departmentProcessUrl.create, params),
  edit: (params: Partial<DepartmentProcess>) => apiClient.post(departmentProcessUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(departmentProcessUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(departmentProcessUrl.updateStatus, params),
}

export const proofingMasterComparisonRequest: CommonRequest<
  ProofingMasterComparison,
  Partial<ProofingMasterComparison>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingMasterComparisonUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingMasterComparisonUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingMasterComparisonUrl.detail, params),
  create: (params: Partial<ProofingMasterComparison>) =>
    apiClient.post(proofingMasterComparisonUrl.create, params),
  edit: (params: Partial<ProofingMasterComparison>) =>
    apiClient.post(proofingMasterComparisonUrl.edit, params),
  getApplyItemList: (params: PagedRequestQuery) =>
    apiClient.post(proofingMasterComparisonUrl.getApplyItemList, params),
  getTemplate: () =>
    apiClient.post(proofingMasterComparisonUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(proofingMasterComparisonUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(proofingMasterComparisonUrl.export, query, {
      responseType: 'blob',
    }),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(proofingMasterComparisonUrl.updateStatus, params),
}

export const baseCommentRequest: CommonRequest<BaseCommentModel, Partial<BaseCommentModel>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(baseCommentUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(baseCommentUrl.search, query),
  create: (params: Partial<BaseCommentModel>) => apiClient.post(baseCommentUrl.create, params),
  edit: (params: Partial<BaseCommentModel>) => apiClient.post(baseCommentUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(baseCommentUrl.delMasData, params),
}

export const auxiliaryWorkGroupRequest: CommonRequest<
  AuxiliaryWorkGroup,
  AuxiliaryWorkGroupRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(auxiliaryWorkGroupUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(auxiliaryWorkGroupUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(auxiliaryWorkGroupUrl.detail, params),
  create: (params: AuxiliaryWorkGroupRequestParams) =>
    apiClient.post(auxiliaryWorkGroupUrl.create, params),
  edit: (params: AuxiliaryWorkGroupRequestParams) =>
    apiClient.post(auxiliaryWorkGroupUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(auxiliaryWorkGroupUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(auxiliaryWorkGroupUrl.updateStatus, params),
}

export const auxiliaryStitchNumberRequest: CommonRequest<
  AuxiliaryStitchNumber,
  AuxiliaryStitchNumberRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(auxiliaryStitchNumberUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(auxiliaryStitchNumberUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(auxiliaryStitchNumberUrl.detail, params),
  create: (params: AuxiliaryStitchNumberRequestParams) =>
    apiClient.post(auxiliaryStitchNumberUrl.create, params),
  edit: (params: AuxiliaryStitchNumberRequestParams) =>
    apiClient.post(auxiliaryStitchNumberUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(auxiliaryStitchNumberUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(auxiliaryStitchNumberUrl.updateStatus, params),
  getTemplate: () =>
    apiClient.post(auxiliaryStitchNumberUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(auxiliaryStitchNumberUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(auxiliaryStitchNumberUrl.export, query, {
      responseType: 'blob',
    }),
}

export const weavingTypePriceRequest: CommonRequest<WeavingTypePrice, Partial<WeavingTypePrice>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(weavingTypePriceUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(weavingTypePriceUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(weavingTypePriceUrl.detail, params),
  create: (params: Partial<WeavingTypePrice>) => apiClient.post(weavingTypePriceUrl.create, params),
  edit: (params: Partial<WeavingTypePrice>) => apiClient.post(weavingTypePriceUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(weavingTypePriceUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(weavingTypePriceUrl.updateStatus, params),
  getTemplate: () =>
    apiClient.post(weavingTypePriceUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(weavingTypePriceUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
}

export const weavingRatioRequest: CommonRequest<WeavingRatio, WeavingRatioRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(weavingRatioUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(weavingRatioUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(weavingRatioUrl.detail, params),
  create: (params: WeavingRatioRequestParams) => apiClient.post(weavingRatioUrl.create, params),
  edit: (params: WeavingRatioRequestParams) => apiClient.post(weavingRatioUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(weavingRatioUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(weavingRatioUrl.updateStatus, params),
  // checkNameUnique: (params: { name: string }) =>
  //   apiClient.post(weavingRatioUrl.checkNameUnique, params),
  // checkCodeUnique: (params: { code: string }) =>
  //   apiClient.post(weavingRatioUrl.checkCodeUnique, params),
}

export const produceProcedureRfidCardRequest: CommonRequest<
  ProduceProcedureRfidCard,
  Partial<ProduceProcedureRfidCard>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceProcedureRfidCardUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceProcedureRfidCardUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(produceProcedureRfidCardUrl.detail, params),
  create: (params: Partial<ProduceProcedureRfidCard>) =>
    apiClient.post(produceProcedureRfidCardUrl.create, params),
  edit: (params: Partial<ProduceProcedureRfidCard>) =>
    apiClient.post(produceProcedureRfidCardUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceProcedureRfidCardUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(produceProcedureRfidCardUrl.updateStatus, params),
  // checkNameUnique: (params: { name: string }) =>
  //   apiClient.post(weavingRatioUrl.checkNameUnique, params),
  // checkCodeUnique: (params: { code: string }) =>
  //   apiClient.post(weavingRatioUrl.checkCodeUnique, params),
}

export const proofingBomSubsidiaryRequest: CommonRequest<
  ProofingMaterialBomSubsidiary,
  ProofingMaterialBomSubsidiaryRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingBomSubsidiaryUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingBomSubsidiaryUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingBomSubsidiaryUrl.detail, params),
  getDtlColors: (params: { masId: string }) =>
    apiClient.post(proofingBomSubsidiaryUrl.getDtlColors, params),
  getDtlSizes: (params: { masId: string }) =>
    apiClient.post(proofingBomSubsidiaryUrl.getDtlSizes, params),
  create: (params: ProofingMaterialBomSubsidiaryRequestParams) =>
    apiClient.post(proofingBomSubsidiaryUrl.create, params),
  edit: (params: ProofingMaterialBomSubsidiaryRequestParams) =>
    apiClient.post(proofingBomSubsidiaryUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingBomSubsidiaryUrl.delMasData, params),
  deleteSlave: (params: { idList: string[]; masId: string }) =>
    apiClient.post(proofingBomSubsidiaryUrl.delSlaveData, params),
  // 审核相关API
  audit: (params: AuditRequestParams) => apiClient.post(proofingBomSubsidiaryUrl.audit, params),
  loadRecordList: (params: { id: string; menuId: string }) =>
    apiClient.post(proofingBomSubsidiaryUrl.recordList, params),
  placeTask: (params: { id: string; prodReceptCompId: string }) =>
    apiClient.post(proofingBomSubsidiaryUrl.placeTask, params),
  reverseTask: (params: { id: string }) =>
    apiClient.post(proofingBomSubsidiaryUrl.reverseTask, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingBomSubsidiaryUrl.invalidMasData, params),
  selectColorListByMasIdItem: (params: { masId: string; itemId: string }) =>
    apiClient.post(proofingBomSubsidiaryUrl.selectColorListByMasIdItem, params),
}

export const proofingDyeEmissionRequest: CommonRequest<
  ProofingDyeEmission,
  ProofingDyeEmissionRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingFrontEmissionUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingFrontEmissionUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingFrontEmissionUrl.detail, params),
  getProofingApplyInfoListByBarCode: (params: { barcode: string }) =>
    apiClient.post(proofingFrontEmissionUrl.detail, params),
  create: (params: ProofingMaterialBomPackRequestParams) =>
    apiClient.post(proofingFrontEmissionUrl.create, params),
  edit: (params: ProofingMaterialBomPackRequestParams) =>
    apiClient.post(proofingFrontEmissionUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingFrontEmissionUrl.delMasData, params),
  saveSizeCrossMap: (params: { idList: string[] }) =>
    apiClient.post(proofingFrontEmissionUrl.saveSizeCrossMap, params),
}

export const proofingBomPackRequest: CommonRequest<
  ProofingMaterialBomPack,
  ProofingMaterialBomPackRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingBomPackUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingBomPackUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingBomPackUrl.detail, params),
  create: (params: ProofingMaterialBomPackRequestParams) =>
    apiClient.post(proofingBomPackUrl.create, params),
  edit: (params: ProofingMaterialBomPackRequestParams) =>
    apiClient.post(proofingBomPackUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingBomPackUrl.delMasData, params),
  deleteSlave: (params: { idList: string[]; masId: string }) =>
    apiClient.post(proofingBomPackUrl.delSlaveData, params),
  // 审核相关API
  audit: (params: AuditRequestParams) => apiClient.post(proofingBomPackUrl.audit, params),
  loadRecordList: (params: { id: string; menuId: string }) =>
    apiClient.post(proofingBomPackUrl.recordList, params),
  placeTask: (params: { id: string; prodReceptCompId: string }) =>
    apiClient.post(proofingBomPackUrl.placeTask, params),
  reverseTask: (params: { id: string }) => apiClient.post(proofingBomPackUrl.reverseTask, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingBomPackUrl.invalidMasData, params),
  selectColorListByMasIdItem: (params: { masId: string; itemId: string }) =>
    apiClient.post(proofingBomPackUrl.selectColorListByMasIdItem, params),
}

export const proofingMaterialBomRequest: CommonRequest<
  ProofingMaterialBomDto,
  ProofingMaterialBomDtoRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingBomUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingBomUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingBomUrl.detail, params),
  create: (params: ProofingMaterialBomDtoRequestParams) =>
    apiClient.post(proofingBomUrl.create, params),
  edit: (params: ProofingMaterialBomDtoRequestParams) =>
    apiClient.post(proofingBomUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(proofingBomUrl.delMasData, params),
  deleteSlave: (params: { idList: string[]; masId: string }) =>
    apiClient.post(proofingBomUrl.delSlaveData, params),
  deleteWeavingRatio: (params: { rowsList: string[]; masId: string }) =>
    apiClient.post(proofingBomUrl.deleteWeavingRatio, params),
  getUnSavedParts: (params: { pfApplyId: string; id?: string }) =>
    apiClient.post(proofingBomUrl.getUnSavedParts, params),
  getApplyDtlWithSizes: (query: ProofingMaterialBomDtlRequestQuery) =>
    apiClient.post(proofingBomUrl.getApplyDtlWithSizes, query),
  saveWeavingRatioWithBasics: (params: ProofingMaterialBomSaveRequestParams) =>
    apiClient.post(proofingBomUrl.saveWeavingRatio, params),
  refreshWeavingRatioParts: (params: { masId: string }) =>
    apiClient.post(proofingBomUrl.refreshWeavingRatioParts, params),
  getMaterialBomUsage: (params: { masId: string }) =>
    apiClient.post(proofingBomUrl.getMaterialBomUsage, params),
  getMaterialBomRatio: (params: { masId: string; seqNumber: number; sysUniqueId: string }) =>
    apiClient.post(proofingBomUrl.getMaterialBomRatio, params),
  getRatioEdit: (params: { masId: string; ratioId: string }) =>
    apiClient.post(proofingBomUrl.getRatioEdit, params),
  findMaterialDatas: (params: { masId: string }) =>
    apiClient.post(proofingBomUrl.findMaterialDatas, params),
  findCrossRatioDatas: (params: { masId: string }) =>
    apiClient.post(proofingBomUrl.findCrossRatioDatas, params),
  saveRatioEdit: (params: ProofingMaterialBomSaveRequestParams) =>
    apiClient.post(proofingBomUrl.saveRatioEdit, params),
  selectMaterialBomDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(proofingBomUrl.selectMaterialBomDetail, params),
  // 审核相关API
  audit: (params: AuditRequestParams) => apiClient.post(proofingBomUrl.audit, params),
  loadRecordList: (params: { id: string; menuId: string }) =>
    apiClient.post(proofingBomUrl.recordList, params),
  placeTask: (params: { id: string; prodReceptCompId: string }) =>
    apiClient.post(proofingBomUrl.placeTask, params),
  reverseTask: (params: { id: string }) => apiClient.post(proofingBomUrl.reverseTask, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingBomUrl.invalidMasData, params),
}

//前道打样复制请求
export const proofingBomDialogRequest = {
  // 获取对话框列表数据（分页）
  getDialogList: (query: PagedRequestQuery & { partsId: string }) =>
    apiClient.post(proofingBomUrl.proofDialog, query),
  // 复制外部用量数据
  copyExternalUsage: (params: { id: string; partsId: string }) =>
    apiClient.post(proofingBomUrl.proofCopy, params),
}

export const humanEmployeeRequest: CommonRequest<HumanEmployee, HumanEmployeeRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(humanEmployeeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(humanEmployeeUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(humanEmployeeUrl.detail, params),
  create: (params: HumanEmployeeRequestParams) => apiClient.post(humanEmployeeUrl.create, params),
  edit: (params: HumanEmployeeRequestParams) => apiClient.post(humanEmployeeUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(humanEmployeeUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(humanEmployeeUrl.updateStatus, params),
}

export const baseWarehouseRequest: CommonRequest<BaseWarehouse, BaseWarehouseRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(baseWarehouseUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(baseWarehouseUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(baseWarehouseUrl.detail, params),
  create: (params: BaseWarehouseRequestParams) => apiClient.post(baseWarehouseUrl.create, params),
  edit: (params: BaseWarehouseRequestParams) => apiClient.post(baseWarehouseUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(baseWarehouseUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(baseWarehouseUrl.updateStatus, params),
}

export const qualityFlawTypeRequest: CommonRequest<QualityFlawType, Partial<QualityFlawType>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(qualityFlawTypeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(qualityFlawTypeUrl.search, query),
  create: (params: Partial<QualityFlawType>) => apiClient.post(qualityFlawTypeUrl.create, params),
  edit: (params: Partial<QualityFlawType>) => apiClient.post(qualityFlawTypeUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(qualityFlawTypeUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(qualityFlawTypeUrl.updateStatus, params),
}

export const warehouseLocationTypeRequest: CommonRequest<
  WarehouseLocationType,
  WarehouseLocationTypeRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(warehouseLocationTypeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(warehouseLocationTypeUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(warehouseLocationTypeUrl.detail, params),
  create: (params: WarehouseLocationTypeRequestParams) =>
    apiClient.post(warehouseLocationTypeUrl.create, params),
  edit: (params: WarehouseLocationTypeRequestParams) =>
    apiClient.post(warehouseLocationTypeUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseLocationTypeUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(warehouseLocationTypeUrl.updateStatus, params),
}

export const warehouseLocationRequest: CommonRequest<
  WarehouseLocation,
  WarehouseLocationRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(warehouseLocationUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(warehouseLocationUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(warehouseLocationUrl.detail, params),
  create: (params: WarehouseLocationRequestParams) =>
    apiClient.post(warehouseLocationUrl.create, params),
  edit: (params: WarehouseLocationRequestParams) =>
    apiClient.post(warehouseLocationUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseLocationUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(warehouseLocationUrl.updateStatus, params),
}

export const warehouseBoundTypeRequest: CommonRequest<
  WarehouseBoundType,
  Partial<WarehouseBoundType>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(warehouseBoundTypeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(warehouseBoundTypeUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(warehouseBoundTypeUrl.detail, params),
  create: (params: WarehouseBoundTypeRequestParams) =>
    apiClient.post(warehouseBoundTypeUrl.create, params),
  edit: (params: WarehouseBoundTypeRequestParams) =>
    apiClient.post(warehouseBoundTypeUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseBoundTypeUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(warehouseBoundTypeUrl.updateStatus, params),
}

export const basePositionRequest: CommonRequest<BasePosition, BasePositionRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(basePositionUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(basePositionUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(basePositionUrl.detail, params),
  create: (params: BasePositionRequestParams) => apiClient.post(basePositionUrl.create, params),
  edit: (params: BasePositionRequestParams) => apiClient.post(basePositionUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(basePositionUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(basePositionUrl.updateStatus, params),
  // checkName: (params: { name: string }) =>
  //   apiClient.post(basePositionUrl.checkNameUnique, params),
  // checkCode: (params: { code: string }) =>
  //   apiClient.post(basePositionUrl.checkCodeUnique, params),
}

export const outsourceIncomingMaterialProcessingTypeRequest: CommonRequest<
  OutsourceIncomingMaterialProcessingType,
  Partial<OutsourceIncomingMaterialProcessingType>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingTypeUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingTypeUrl.search, query),
  getDetail: (params: { id: string }) =>
    apiClient.post(outsourceIncomingMaterialProcessingTypeUrl.detail, params),
  create: (params: BasePositionRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingTypeUrl.create, params),
  edit: (params: BasePositionRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingTypeUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceIncomingMaterialProcessingTypeUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(outsourceIncomingMaterialProcessingTypeUrl.updateStatus, params),
}

export const humanNationRequest: CommonRequest<HumanNation, HumanNationRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(humanNationUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(humanNationUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(humanNationUrl.detail, params),
  create: (params: HumanNationRequestParams) => apiClient.post(humanNationUrl.create, params),
  edit: (params: HumanNationRequestParams) => apiClient.post(humanNationUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(humanNationUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(humanNationUrl.updateStatus, params),
  checkName: (params: { name: string }) => apiClient.post(humanNationUrl.checkNameUnique, params),
  checkCode: (params: { code: string }) => apiClient.post(humanNationUrl.checkCodeUnique, params),
}

export const humanEducationRequest: CommonRequest<HumanEducation, HumanEducationRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(humanEducationUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(humanEducationUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(humanEducationUrl.detail, params),
  create: (params: HumanEducationRequestParams) => apiClient.post(humanEducationUrl.create, params),
  edit: (params: HumanEducationRequestParams) => apiClient.post(humanEducationUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(humanEducationUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(humanEducationUrl.updateStatus, params),
  checkName: (params: { name: string }) =>
    apiClient.post(humanEducationUrl.checkNameUnique, params),
  checkCode: (params: { code: string }) =>
    apiClient.post(humanEducationUrl.checkCodeUnique, params),
}

export const auxiliaryMachineTypeRequest: CommonRequest<
  AuxiliaryMachineType,
  AuxiliaryMachineTypeRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(auxiliaryMachineTypeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(auxiliaryMachineTypeUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(auxiliaryMachineTypeUrl.detail, params),
  create: (params: AuxiliaryMachineTypeRequestParams) =>
    apiClient.post(auxiliaryMachineTypeUrl.create, params),
  edit: (params: AuxiliaryMachineTypeRequestParams) =>
    apiClient.post(auxiliaryMachineTypeUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(auxiliaryMachineTypeUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(auxiliaryMachineTypeUrl.updateStatus, params),
  // checkName: (params: { name: string }) =>
  //   apiClient.post(auxiliaryMachineTypeUrl.checkNameUnique, params),
  // checkCode: (params: { code: string }) =>
  //   apiClient.post(auxiliaryMachineTypeUrl.checkCodeUnique, params),
}

export const auxiliaryMachineSizeRequest: CommonRequest<
  AuxiliaryMachineSize,
  AuxiliaryMachineSizeRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(auxiliaryMachineSizeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(auxiliaryMachineSizeUrl.search, query),
  create: (params: AuxiliaryMachineSizeRequestParams) =>
    apiClient.post(auxiliaryMachineSizeUrl.create, params),
  edit: (params: AuxiliaryMachineSizeRequestParams) =>
    apiClient.post(auxiliaryMachineSizeUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(auxiliaryMachineSizeUrl.updateStatus, params),
}

export const auxiliaryMachineRequest: CommonRequest<
  AuxiliaryMachine,
  AuxiliaryMachineRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(auxiliaryMachineUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(auxiliaryMachineUrl.search, query),
  create: (params: AuxiliaryMachineRequestParams) =>
    apiClient.post(auxiliaryMachineUrl.create, params),
  edit: (params: AuxiliaryMachineRequestParams) => apiClient.post(auxiliaryMachineUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(auxiliaryMachineUrl.updateStatus, params),
  getTemplate: () =>
    apiClient.post(auxiliaryMachineUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(auxiliaryMachineUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(auxiliaryMachineUrl.export, query, {
      responseType: 'blob',
    }),
}

export const baseCurrencyRequest: CommonRequest<BaseCurrency, BaseCurrencyRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(baseCurrencyUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(baseCurrencyUrl.search, query),
  create: (params: BaseCurrencyRequestParams) => apiClient.post(baseCurrencyUrl.create, params),
  edit: (params: BaseCurrencyRequestParams) => apiClient.post(baseCurrencyUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(baseCurrencyUrl.delete, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(baseCurrencyUrl.updateStatus, params),
}

export const baseCupSizeRequest: CommonRequest<BaseCupSize, Partial<BaseCupSize>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(baseCupSizeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(baseCupSizeUrl.search, query),
  create: (params: Partial<BaseCupSize>) => apiClient.post(baseCupSizeUrl.create, params),
  edit: (params: Partial<BaseCupSize>) => apiClient.post(baseCupSizeUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(baseCupSizeUrl.delete, params),
}

export const componentsSettingRequest: CommonRequest<
  ComponentsSetting,
  Partial<ComponentsSetting>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(componentsSettingUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(componentsSettingUrl.search, query),
  create: (params: BaseCurrencyRequestParams) =>
    apiClient.post(componentsSettingUrl.create, params),
  edit: (params: BaseCurrencyRequestParams) => apiClient.post(componentsSettingUrl.edit, params),
}

export const outsourceTypeRequest: CommonRequest<PropertyCategory, Partial<PropertyCategory>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceTypeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceTypeUrl.search, query),
  create: (params: Partial<PropertyCategory>) => apiClient.post(outsourceTypeUrl.create, params),
  getDetail: (params: { id: string }) => apiClient.post(outsourceTypeUrl.detail, params),
  edit: (params: Partial<PropertyCategory>) => apiClient.post(outsourceTypeUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(outsourceTypeUrl.delete, params),
}

export const warehouseInBoundOtherRequest: CommonRequest<
  WarehouseInBoundOther,
  WarehouseInBoundOtherRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(warehouseInBoundOtherUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(warehouseInBoundOtherUrl.search, query),
  create: (params: WarehouseInBoundOtherRequestParams) =>
    apiClient.post(warehouseInBoundOtherUrl.create, params),
  edit: (params: WarehouseInBoundOtherRequestParams) =>
    apiClient.post(warehouseInBoundOtherUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(warehouseInBoundOtherUrl.detail, params),
  invalid: (params: { masId: string }) => apiClient.post(warehouseInBoundOtherUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(warehouseInBoundOtherUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseInBoundOtherUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(warehouseInBoundOtherUrl.delSlaveData, params),
}

export const produceHandoverRequest: CommonRequest<ProduceHandover, ProduceHandoverRequestParams> =
  {
    getList: (query: PagedRequestQuery) => apiClient.post(produceHandoverUrl.list, query),
    search: (query: PagedRequestQuery) => apiClient.post(produceHandoverUrl.search, query),
    create: (params: ProduceHandoverRequestParams) =>
      apiClient.post(produceHandoverUrl.create, params),
    edit: (params: ProduceHandoverRequestParams) => apiClient.post(produceHandoverUrl.edit, params),
    getDetail: (params: { id: string }) => apiClient.post(produceHandoverUrl.detail, params),
    // invalid: (params: { masId: string }) =>
    //   apiClient.post(produceHandoverUrl.invalid, params),
    // audit: (params: AuditRequestParams) =>
    // apiClient.post(produceHandoverUrl.audit, params),
    delMasData: (params: { idList: string[] }) => apiClient.post(produceHandoverUrl.delete, params),
    // delSlaveData: (params: { masId: string; idList: string[] }) =>
    //   apiClient.post(produceHandoverUrl.delSlaveData, params),
  }
// 外协订单
export const outsourceOrderRequest: CommonRequest<OutsourceOrder, OutsourceOrderRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceOrderUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceOrderUrl.search, query),
  create: (params: OutsourceOrderRequestParams) => apiClient.post(outsourceOrderUrl.create, params),
  edit: (params: OutsourceOrderRequestParams) => apiClient.post(outsourceOrderUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(outsourceOrderUrl.detail, params),
  getSubDetail: (params: { id: string }) => apiClient.post(outsourceOrderUrl.getSubDetail, params),
  invalid: (params: { masId: string }) => apiClient.post(outsourceOrderUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(outsourceOrderUrl.audit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(outsourceOrderUrl.delete, params),
  getProcessList: (params: { itemId: string; prodOrderId: string }) =>
    apiClient.post(outsourceOrderUrl.getProcessList, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(outsourceOrderUrl.delSlaveData, params),
  produceTaskBills: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(outsourceOrderUrl.produceTaskBills, query),
  produceTaskDtls: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(outsourceOrderUrl.produceTaskDtls, query),
  getByBarcode: (params: { weavingBarcode: string }) =>
    apiClient.post(outsourceOrderUrl.getByBarcode, params),
  saveWithBarcode: (params: Partial<OutsourceOrderDtl>) =>
    apiClient.post(outsourceOrderUrl.saveWithBarcode, params),
  getProduceTaskDtlsWithSizeCross: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(outsourceOrderUrl.getProduceTaskDtlsWithSizeCross, query),
}
// 外协来料加工入库
export const outsourceIncomingMaterialProcessingInBoundRequest: CommonRequest<
  OutsourceIncomingMaterialProcessingInBound,
  OutsourceIncomingMaterialProcessingInBoundRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingInBoundUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingInBoundUrl.search, query),
  create: (params: OutsourceIncomingMaterialProcessingInBoundRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingInBoundUrl.create, params),
  edit: (params: OutsourceIncomingMaterialProcessingInBoundRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingInBoundUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(outsourceIncomingMaterialProcessingInBoundUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(outsourceIncomingMaterialProcessingInBoundUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingInBoundUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceIncomingMaterialProcessingInBoundUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(outsourceIncomingMaterialProcessingInBoundUrl.delSlaveData, params),
  getOutsourceOutboundDtl: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingInBoundUrl.osOutBoundDtl, query),
}
// 外协来料加工出库
export const outsourceIncomingMaterialProcessingOutBoundRequest: CommonRequest<
  OutsourceIncomingMaterialProcessingOutBound,
  OutsourceIncomingMaterialProcessingOutBoundRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOutBoundUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOutBoundUrl.search, query),
  create: (params: OutsourceIncomingMaterialProcessingOutBoundRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingOutBoundUrl.create, params),
  edit: (params: OutsourceIncomingMaterialProcessingOutBoundRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingOutBoundUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(outsourceIncomingMaterialProcessingOutBoundUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(outsourceIncomingMaterialProcessingOutBoundUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingOutBoundUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceIncomingMaterialProcessingOutBoundUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(outsourceIncomingMaterialProcessingOutBoundUrl.delSlaveData, params),
  getOutsourceOrderDtl: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOutBoundUrl.osOrderDtl, query),
}
// 外协来料加工订单-产品
export const outsourceIncomingMaterialProcessingOrderRequest: CommonRequest<
  OutsourceIncomingMaterialProcessingOrder,
  OutsourceIncomingMaterialProcessingOrderRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.search, query),
  create: (params: OutsourceIncomingMaterialProcessingOrderRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.create, params),
  edit: (params: OutsourceIncomingMaterialProcessingOrderRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.delSlaveData, params),
}
// 外协来料加工订单-物料
export const outsourceIncomingMaterialProcessingOrderMaterialRequest: CommonRequest<
  OutsourceIncomingMaterialProcessingOrder,
  OutsourceIncomingMaterialProcessingOrderRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderMaterialUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderMaterialUrl.search, query),
  create: (params: OutsourceIncomingMaterialProcessingOrderRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderMaterialUrl.create, params),
  edit: (params: OutsourceIncomingMaterialProcessingOrderRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderMaterialUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderMaterialUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderMaterialUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderMaterialUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderMaterialUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderMaterialUrl.delSlaveData, params),
}
// 外协物料订单
export const outsourceMaterialOrderRequest: CommonRequest<
  OutsourceMaterialOrder,
  OutsourceMaterialOrderRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceMaterialOrderUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceMaterialOrderUrl.search, query),
  create: (params: OutsourceMaterialOrderRequestParams) =>
    apiClient.post(outsourceMaterialOrderUrl.create, params),
  edit: (params: OutsourceMaterialOrderRequestParams) =>
    apiClient.post(outsourceMaterialOrderUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(outsourceMaterialOrderUrl.detail, params),
  invalid: (params: { masId: string }) => apiClient.post(outsourceMaterialOrderUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(outsourceMaterialOrderUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceMaterialOrderUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(outsourceMaterialOrderUrl.delSlaveData, params),
  produceTaskBills: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(outsourceMaterialOrderUrl.produceTaskBills, query),
}
// 织造工序单价
export const produceWeavingProcessPriceRequest: CommonRequest<
  ProduceWeavingProcessPrice,
  ProduceWeavingProcessPriceRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceWeavingProcessPriceUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceWeavingProcessPriceUrl.search, query),
  create: (params: ProduceWeavingProcessPriceRequestParams) =>
    apiClient.post(produceWeavingProcessPriceUrl.create, params),
  edit: (params: ProduceWeavingProcessPriceRequestParams) =>
    apiClient.post(produceWeavingProcessPriceUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(produceWeavingProcessPriceUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(produceWeavingProcessPriceUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(produceWeavingProcessPriceUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceWeavingProcessPriceUrl.delMasData, params),
  produceTaskBills: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(produceWeavingProcessPriceUrl.produceTaskBills, query),
}
// 前道工价变更
export const produceWeavingProcessPriceAdjustmentRequest: CommonRequest<
  ProduceWeavingProcessPriceAdjustment,
  ProduceWeavingProcessPriceAdjustmentRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(produceWeavingProcessPriceAdjustmentUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceWeavingProcessPriceAdjustmentUrl.search, query),
  create: (params: ProduceWeavingProcessPriceAdjustmentRequestParams) =>
    apiClient.post(produceWeavingProcessPriceAdjustmentUrl.create, params),
  edit: (params: ProduceWeavingProcessPriceAdjustmentRequestParams) =>
    apiClient.post(produceWeavingProcessPriceAdjustmentUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(produceWeavingProcessPriceAdjustmentUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(produceWeavingProcessPriceAdjustmentUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(produceWeavingProcessPriceAdjustmentUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceWeavingProcessPriceAdjustmentUrl.delMasData, params),
}
// 发货出库
export const warehouseOutBoundDeliverRequest: CommonRequest<
  WarehouseOutBoundDeliver,
  WarehouseOutBoundDeliverRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(warehouseOutBoundDeliverUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(warehouseOutBoundDeliverUrl.search, query),
  create: (params: WarehouseOutBoundDeliverRequestParams) =>
    apiClient.post(warehouseOutBoundDeliverUrl.create, params),
  edit: (params: WarehouseOutBoundDeliverRequestParams) =>
    apiClient.post(warehouseOutBoundDeliverUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(warehouseOutBoundDeliverUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(warehouseOutBoundDeliverUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(warehouseOutBoundDeliverUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseOutBoundDeliverUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(warehouseOutBoundDeliverUrl.delSlaveData, params),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getSaleOrderDtl: (params: { compId: string; [property: string]: any }) =>
    apiClient.post(warehouseOutBoundDeliverUrl.getSaleOrderDtl, params),
}
// 织造机台排班
export const produceWeavingClassRequest: CommonRequest<
  ProduceWeavingClass,
  ProduceWeavingClassRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceWeavingClassUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceWeavingClassUrl.search, query),
  create: (params: ProduceWeavingClassRequestParams) =>
    apiClient.post(produceWeavingClassUrl.create, params),
  edit: (params: ProduceWeavingClassRequestParams) =>
    apiClient.post(produceWeavingClassUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(produceWeavingClassUrl.detail, params),
  invalid: (params: { masId: string }) => apiClient.post(produceWeavingClassUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceWeavingClassUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceWeavingClassUrl.delMasData, params),
  copy: (params: {
    id?: string
    targetDocDate: string
    yesterdayDocDate?: string
    copyFlag: string
  }) => apiClient.post(produceWeavingClassUrl.copy, params),
}
// 机台维修记录
export const produceMachineRepairRequest: CommonRequest<
  ProduceMachineRepair,
  ProduceMachineRepairRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceMachineRepairUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceMachineRepairUrl.search, query),
  create: (params: ProduceMachineRepairRequestParams) =>
    apiClient.post(produceMachineRepairUrl.create, params),
  edit: (params: ProduceMachineRepairRequestParams) =>
    apiClient.post(produceMachineRepairUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(produceMachineRepairUrl.detail, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceMachineRepairUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceMachineRepairUrl.delMasData, params),
  invalid: (params: { masId: string }) => apiClient.post(produceMachineRepairUrl.invalid, params),
}
// 织造机台巡检计划
export const produceMachinePatrolPlanRequest: CommonRequest<
  ProduceMachinePatrolPlan,
  ProduceMachinePatrolPlanRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceMachinePatrolPlanUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceMachinePatrolPlanUrl.search, query),
  create: (params: ProduceMachinePatrolPlanRequestParams) =>
    apiClient.post(produceMachinePatrolPlanUrl.create, params),
  edit: (params: ProduceMachinePatrolPlanRequestParams) =>
    apiClient.post(produceMachinePatrolPlanUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(produceMachinePatrolPlanUrl.detail, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceMachinePatrolPlanUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceMachinePatrolPlanUrl.delMasData, params),
}
// 机台巡检登记
export const produceMachinePatrolRegisterRequest: CommonRequest<
  ProduceMachinePatrolRegister,
  Partial<ProduceMachinePatrolRegister>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(produceMachinePatrolRegisterUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceMachinePatrolRegisterUrl.search, query),
  create: (params: Partial<ProduceMachinePatrolRegister>) =>
    apiClient.post(produceMachinePatrolRegisterUrl.create, params),
  edit: (params: Partial<ProduceMachinePatrolRegister>) =>
    apiClient.post(produceMachinePatrolRegisterUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(produceMachinePatrolRegisterUrl.detail, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(produceMachinePatrolRegisterUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceMachinePatrolRegisterUrl.delMasData, params),
  getByBarcode: (params: { barcode: string }) =>
    apiClient.post(produceMachinePatrolRegisterUrl.getByBarcode, params),
  getPatrolPlan: (params: { sourceId: string; mcId: string }) =>
    apiClient.post(produceMachinePatrolRegisterUrl.getPatrolPlan, params),
}
// 调拨出库
export const warehouseOutBoundDeployRequest: CommonRequest<
  WarehouseOutBoundDeploy,
  WarehouseOutBoundDeployRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(warehouseOutBoundDeployUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(warehouseOutBoundDeployUrl.search, query),
  create: (params: WarehouseOutBoundDeployRequestParams) =>
    apiClient.post(warehouseOutBoundDeployUrl.create, params),
  edit: (params: WarehouseOutBoundDeployRequestParams) =>
    apiClient.post(warehouseOutBoundDeployUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(warehouseOutBoundDeployUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(warehouseOutBoundDeployUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(warehouseOutBoundDeployUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseOutBoundDeployUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(warehouseOutBoundDeployUrl.delSlaveData, params),
}
// 调拨入库
export const warehouseInBoundDeployRequest: CommonRequest<
  WarehouseInBoundDeploy,
  WarehouseInBoundDeployRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(warehouseInBoundDeployUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(warehouseInBoundDeployUrl.search, query),
  create: (params: WarehouseInBoundDeployRequestParams) =>
    apiClient.post(warehouseInBoundDeployUrl.create, params),
  edit: (params: WarehouseInBoundDeployRequestParams) =>
    apiClient.post(warehouseInBoundDeployUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(warehouseInBoundDeployUrl.detail, params),
  invalid: (params: { masId: string }) => apiClient.post(warehouseInBoundDeployUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(warehouseInBoundDeployUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseInBoundDeployUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(warehouseInBoundDeployUrl.delSlaveData, params),
}
// 物料条码但
export const warehouseMaterialBarcodeRequest: CommonRequest<
  WarehouseMaterialBarcode,
  WarehouseMaterialBarcodeRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(warehouseMaterialBarcodeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(warehouseMaterialBarcodeUrl.search, query),
  create: (params: WarehouseMaterialBarcodeRequestParams) =>
    apiClient.post(warehouseMaterialBarcodeUrl.create, params),
  edit: (params: WarehouseMaterialBarcodeRequestParams) =>
    apiClient.post(warehouseMaterialBarcodeUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseMaterialBarcodeUrl.delMasData, params),
}
// 库位调拨记录
export const warehouseLocationDeployRecordRequest: CommonRequest<
  WarehouseLocationDeployRecord,
  Partial<WarehouseLocationDeployRecord>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseLocationDeployRecordUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseLocationDeployRecordUrl.search, query),
  create: (params: Partial<WarehouseLocationDeployRecord>) =>
    apiClient.post(warehouseLocationDeployRecordUrl.create, params),
  edit: (params: Partial<WarehouseLocationDeployRecord>) =>
    apiClient.post(warehouseLocationDeployRecordUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseLocationDeployRecordUrl.delMasData, params),
  getOriginalLocation: (params: { barcode: string }) =>
    apiClient.post(warehouseLocationDeployRecordUrl.originalLocation, params),
}
// 库位入库记录
export const warehouseLocationInBoundRecordRequest: CommonRequest<
  WarehouseLocationInBoundRecord,
  Partial<WarehouseLocationInBoundRecord>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseLocationInBoundRecordUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseLocationInBoundRecordUrl.search, query),
  create: (params: Partial<WarehouseLocationInBoundRecord>) =>
    apiClient.post(warehouseLocationInBoundRecordUrl.create, params),
  edit: (params: Partial<WarehouseLocationInBoundRecord>) =>
    apiClient.post(warehouseLocationInBoundRecordUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseLocationInBoundRecordUrl.delMasData, params),
}
// 库位出库记录
export const warehouseLocationOutBoundRecordRequest: CommonRequest<
  WarehouseLocationOutBoundRecord,
  Partial<WarehouseLocationOutBoundRecord>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseLocationOutBoundRecordUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseLocationOutBoundRecordUrl.search, query),
  create: (params: Partial<WarehouseLocationOutBoundRecord>) =>
    apiClient.post(warehouseLocationOutBoundRecordUrl.create, params),
  edit: (params: Partial<WarehouseLocationOutBoundRecord>) =>
    apiClient.post(warehouseLocationOutBoundRecordUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseLocationOutBoundRecordUrl.delMasData, params),
  getBarcodeQty: (params: { barcode: string }) =>
    apiClient.post(warehouseLocationOutBoundRecordUrl.barcodeQty, params),
}
// 发货退库
export const warehouseInBoundDeliverReturnsRequest: CommonRequest<
  WarehouseInBoundDeliverReturns,
  WarehouseInBoundDeliverReturnsRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseInBoundDeliverReturnsUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseInBoundDeliverReturnsUrl.search, query),
  create: (params: WarehouseInBoundDeliverReturnsRequestParams) =>
    apiClient.post(warehouseInBoundDeliverReturnsUrl.create, params),
  edit: (params: WarehouseInBoundDeliverReturnsRequestParams) =>
    apiClient.post(warehouseInBoundDeliverReturnsUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(warehouseInBoundDeliverReturnsUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(warehouseInBoundDeliverReturnsUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(warehouseInBoundDeliverReturnsUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseInBoundDeliverReturnsUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(warehouseInBoundDeliverReturnsUrl.delSlaveData, params),
}
// 采购退库
export const warehouseOutBoundPurchaseReturnsRequest: CommonRequest<
  WarehouseOutBoundPurchaseReturns,
  WarehouseOutBoundPurchaseReturnsRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseOutBoundPurchaseReturnsUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseOutBoundPurchaseReturnsUrl.search, query),
  create: (params: WarehouseOutBoundPurchaseReturnsRequestParams) =>
    apiClient.post(warehouseOutBoundPurchaseReturnsUrl.create, params),
  edit: (params: WarehouseOutBoundPurchaseReturnsRequestParams) =>
    apiClient.post(warehouseOutBoundPurchaseReturnsUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(warehouseOutBoundPurchaseReturnsUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(warehouseOutBoundPurchaseReturnsUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(warehouseOutBoundPurchaseReturnsUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseOutBoundPurchaseReturnsUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(warehouseOutBoundPurchaseReturnsUrl.delSlaveData, params),
  getPurchaseInboundList: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(warehouseOutBoundPurchaseReturnsUrl.purchaseInboundList, query),
}
// 采购入库
export const warehouseInBoundPurchaseRequest: CommonRequest<
  WarehouseInBoundPurchase,
  WarehouseInBoundPurchaseRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(warehouseInBoundPurchaseUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(warehouseInBoundPurchaseUrl.search, query),
  create: (params: WarehouseInBoundPurchaseRequestParams) =>
    apiClient.post(warehouseInBoundPurchaseUrl.create, params),
  edit: (params: WarehouseInBoundPurchaseRequestParams) =>
    apiClient.post(warehouseInBoundPurchaseUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(warehouseInBoundPurchaseUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(warehouseInBoundPurchaseUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(warehouseInBoundPurchaseUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseInBoundPurchaseUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(warehouseInBoundPurchaseUrl.delSlaveData, params),
  getPurchaseOrderList: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(warehouseInBoundPurchaseUrl.purchaseOrder, query),
  getPurchaseOrderDtlList: (query: { id: string; itemTypeId: string }) =>
    apiClient.post(warehouseInBoundPurchaseUrl.purchaseOrderDtl, query),
}
// 车间领料退库
export const warehouseInBoundWorkshopRejectionRequest: CommonRequest<
  WarehouseInBoundWorkshopRejection,
  WarehouseInBoundWorkshopRejectionRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.search, query),
  create: (params: WarehouseInBoundWorkshopRejectionRequestParams) =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.create, params),
  edit: (params: WarehouseInBoundWorkshopRejectionRequestParams) =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.delSlaveData, params),
  importData: (formData: FormData) =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.importData, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getTemplate: () =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.getTemplate, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
}
// 车间领料出库
export const warehouseOutBoundWorkshopPickupRequest: CommonRequest<
  WarehouseOutBoundWorkshopPickup,
  WarehouseOutBoundWorkshopPickupRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.search, query),
  create: (params: WarehouseOutBoundWorkshopPickupRequestParams) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.create, params),
  edit: (params: WarehouseOutBoundWorkshopPickupRequestParams) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.invalid, params),
  getPickupPlanList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.pickupPlan, query),
  getPickupPlanDtl: (query: PagedRequestQuery) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.pickupPlanDtl, query),
  audit: (params: AuditRequestParams) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.delSlaveData, params),
  getExamineInventory: (params: PagedRequestQuery) =>
    apiClient.post(examineInventoryUrl.list, params),
}

export const warehouseOutBoundOtherRequest: CommonRequest<
  WarehouseOutBoundOther,
  WarehouseOutBoundOtherRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(warehouseOutBoundOtherUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(warehouseOutBoundOtherUrl.search, query),
  create: (params: WarehouseOutBoundOtherRequestParams) =>
    apiClient.post(warehouseOutBoundOtherUrl.create, params),
  edit: (params: WarehouseOutBoundOtherRequestParams) =>
    apiClient.post(warehouseOutBoundOtherUrl.edit, params),
  getDetail: (params: { id: string; itemTypeId?: string }) =>
    apiClient.post(warehouseOutBoundOtherUrl.detail, params),
  invalid: (params: { masId: string }) => apiClient.post(warehouseOutBoundOtherUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(warehouseOutBoundOtherUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseOutBoundOtherUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(warehouseOutBoundOtherUrl.delSlaveData, params),
}

export const purchaseMaterialPlanRequest: CommonRequest<
  PurchaseMaterialPlan,
  PurchaseMaterialPlanRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(purchaseMaterialPlanUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(purchaseMaterialPlanUrl.search, query),
  create: (params: PurchaseMaterialPlanRequestParams) =>
    apiClient.post(purchaseMaterialPlanUrl.create, params),
  edit: (params: PurchaseMaterialPlanRequestParams) =>
    apiClient.post(purchaseMaterialPlanUrl.edit, params),
  getDetail: (params: { id: string; itemTypeId?: string }) =>
    apiClient.post(purchaseMaterialPlanUrl.detail, params),
  invalid: (params: { masId: string }) => apiClient.post(purchaseMaterialPlanUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(purchaseMaterialPlanUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(purchaseMaterialPlanUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(purchaseMaterialPlanUrl.delSlaveData, params),
  recordList: (params: { id: string; menuId: string }) =>
    apiClient.post(purchaseMaterialPlanUrl.recordList, params),
  getProduceOrderList: (query: PagedRequestQuery) =>
    apiClient.post(purchaseMaterialPlanUrl.produceOrder, query),
  calculateMaterial: (params: { prodOrderId: string; subscribeType: string; itemTypeId: string }) =>
    apiClient.post(purchaseMaterialPlanUrl.calculateMaterial, params),
}

export const purchaseMaterialOrderRequest: CommonRequest<
  PurchaseMaterialOrder,
  PurchaseMaterialOrderRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(purchaseMaterialOrderUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(purchaseMaterialOrderUrl.search, query),
  create: (params: PurchaseMaterialOrderRequestParams) =>
    apiClient.post(purchaseMaterialOrderUrl.create, params),
  edit: (params: PurchaseMaterialOrderRequestParams) =>
    apiClient.post(purchaseMaterialOrderUrl.edit, params),
  getDetail: (params: { id: string; itemTypeId?: string }) =>
    apiClient.post(purchaseMaterialOrderUrl.detail, params),
  invalid: (params: { masId: string }) => apiClient.post(purchaseMaterialOrderUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(purchaseMaterialOrderUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(purchaseMaterialOrderUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(purchaseMaterialOrderUrl.delSlaveData, params),
  recordList: (params: { id: string; menuId: string }) =>
    apiClient.post(purchaseMaterialOrderUrl.recordList, params),
  getPurchaseMaterialPlanDtls: (query: PagedRequestQuery) =>
    apiClient.post(purchaseMaterialOrderUrl.purchasePlanList, query),
}

export const outsourceOutBoundRequest: CommonRequest<
  OutsourceOutBound,
  OutsourceOutBoundRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceOutBoundUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceOutBoundUrl.search, query),
  create: (params: OutsourceOutBoundRequestParams) =>
    apiClient.post(outsourceOutBoundUrl.create, params),
  edit: (params: OutsourceOutBoundRequestParams) =>
    apiClient.post(outsourceOutBoundUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(outsourceOutBoundUrl.detail, params),
  outsourceOutboundRecord: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(outsourceOutBoundUrl.outsourceOutboundRecord, query),
  getOutsourceOutboundDtl: (query: PagedRequestQuery) =>
    apiClient.post(outsourceOutBoundUrl.outsourceOutboundDtl, query),
  produceTaskBills: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(outsourceOutBoundUrl.produceTaskBills, query),
  issuedCardBills: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(outsourceOutBoundUrl.issuedCardBills, query),
  outsourceOrder: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(outsourceOutBoundUrl.outsourceOrder, query),
  invalid: (params: { masId: string }) => apiClient.post(outsourceOutBoundUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(outsourceOutBoundUrl.audit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(outsourceOutBoundUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(outsourceOutBoundUrl.delSlaveData, params),
  getByBarcode: (params: { barcode: string }) =>
    apiClient.post(outsourceOutBoundUrl.getByBarcode, params),
  getOutsourceOrderColor: (params: {
    osTypeId?: string
    itemTypeId?: string
    supplierId?: string
    compId?: string
    barcode?: string
  }) => apiClient.post(outsourceOutBoundUrl.outsourceOrderColor, params),
  barCodeSubmit: (params: OutsourceOutBoundRequestParams) =>
    apiClient.post(outsourceOutBoundUrl.barCodeSubmit, params),
}

export const outsourceOrderColorRequest: BaseCommonRequest<
  OutsourceOrderDtl,
  Partial<OutsourceOrderDtl>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(outsourceOutBoundUrl.outsourceOrderColor, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(outsourceOutBoundUrl.outsourceOrderColor, query),
}

export const outsourceProcessingPriceRequest: CommonRequest<
  OutsourceProcessingPrice,
  OutsourceProcessingPriceRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceProcessingPriceUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceProcessingPriceUrl.search, query),
  create: (params: OutsourceProcessingPriceRequestParams) =>
    apiClient.post(outsourceProcessingPriceUrl.create, params),
  edit: (params: OutsourceProcessingPriceRequestParams) =>
    apiClient.post(outsourceProcessingPriceUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(outsourceProcessingPriceUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(outsourceProcessingPriceUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(outsourceProcessingPriceUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceProcessingPriceUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(outsourceProcessingPriceUrl.delSlaveData, params),
}

export const warehouseInBoundFinishedProductRequest: CommonRequest<
  WarehouseInBoundFinishedProduct,
  WarehouseInBoundFinishedProductRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseInBoundFinishedProductUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseInBoundFinishedProductUrl.search, query),
  create: (params: OutsourceInBoundRequestParams) =>
    apiClient.post(warehouseInBoundFinishedProductUrl.create, params),
  edit: (params: OutsourceInBoundRequestParams) =>
    apiClient.post(warehouseInBoundFinishedProductUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(warehouseInBoundFinishedProductUrl.detail, params),
  saleOrder: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(warehouseInBoundFinishedProductUrl.saleOrder, query),
  invalid: (params: { masId: string }) =>
    apiClient.post(warehouseInBoundFinishedProductUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(warehouseInBoundFinishedProductUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseInBoundFinishedProductUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(warehouseInBoundFinishedProductUrl.delSlaveData, params),
}

export const outsourceInBoundRequest: CommonRequest<
  OutsourceInBound,
  OutsourceInBoundRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceInBoundUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceInBoundUrl.search, query),
  create: (params: OutsourceInBoundRequestParams) =>
    apiClient.post(outsourceInBoundUrl.create, params),
  getByBarcode: (params: { barcode: string }) =>
    apiClient.post(outsourceInBoundUrl.getByBarcode, params),
  edit: (params: OutsourceInBoundRequestParams) => apiClient.post(outsourceInBoundUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(outsourceInBoundUrl.detail, params),
  getOutsourceIncomingMaterialOutboundDtl: (query: PagedRequestQuery) =>
    apiClient.post(outsourceInBoundUrl.outsourceIncomingMaterialOutboundDtl, query),
  produceTaskBills: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(outsourceInBoundUrl.produceTaskBills, query),
  getOutsourceInboundDtl: (query: PagedRequestQuery) =>
    apiClient.post(outsourceInBoundUrl.outsourceInBoundDtl, query),
  outsourceInboundRecord: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(outsourceInBoundUrl.outsourceInBoundRecord, query),
  outsourceOutboundDtls: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(outsourceInBoundUrl.outsourceOutboundDtls, query),
  outsourceOrder: (query: Partial<PagedRequestQuery>) =>
    apiClient.post(outsourceInBoundUrl.outsourceOrder, query),
  invalid: (params: { masId: string }) => apiClient.post(outsourceInBoundUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(outsourceInBoundUrl.audit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(outsourceInBoundUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(outsourceInBoundUrl.delSlaveData, params),
  getPrintData: (query: { id: string; idList: string[]; qltStdId?: string }) =>
    apiClient.post(outsourceInBoundUrl.printData, query),
}

export const outsourceInBoundMaterialRequest: CommonRequest<
  OutsourceInBoundMaterial,
  OutsourceInBoundMaterialRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceInBoundMaterialUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceInBoundMaterialUrl.search, query),
  create: (params: OutsourceInBoundMaterialRequestParams) =>
    apiClient.post(outsourceInBoundMaterialUrl.create, params),
  edit: (params: OutsourceInBoundMaterialRequestParams) =>
    apiClient.post(outsourceInBoundMaterialUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(outsourceInBoundMaterialUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(outsourceInBoundMaterialUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(outsourceInBoundMaterialUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceInBoundMaterialUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(outsourceInBoundMaterialUrl.delSlaveData, params),
}

export const outsourceOutBoundMaterialRequest: CommonRequest<
  OutsourceOutBoundMaterial,
  OutsourceOutBoundMaterialRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceOutBoundMaterialUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceOutBoundMaterialUrl.search, query),
  create: (params: OutsourceOutBoundMaterialRequestParams) =>
    apiClient.post(outsourceOutBoundMaterialUrl.create, params),
  edit: (params: OutsourceOutBoundMaterialRequestParams) =>
    apiClient.post(outsourceOutBoundMaterialUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(outsourceOutBoundMaterialUrl.detail, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(outsourceOutBoundMaterialUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(outsourceOutBoundMaterialUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceOutBoundMaterialUrl.delete, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(outsourceOutBoundMaterialUrl.delSlaveData, params),
}

export const produceSewingSheetRequest: CommonRequest<
  ProduceSewingSheet,
  ProduceSewingSheetRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceSewingSheetUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceSewingSheetUrl.search, query),
  create: (params: ProduceSewingSheetRequestParams) =>
    apiClient.post(produceSewingSheetUrl.create, params),
  edit: (params: ProduceSewingSheetRequestParams) =>
    apiClient.post(produceSewingSheetUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(produceSewingSheetUrl.detail, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceSewingSheetUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSewingSheetUrl.invalidMasData, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSewingSheetUrl.delMasData, params),
  getByBarcode: (params: { barcode: string; compId?: string }) =>
    apiClient.post(produceSewingSheetUrl.getByBarcode, params),
  getSizeList: (params: { sizeId?: string; itemId?: string; prodOrderId?: string }) =>
    apiClient.post(produceSewingSheetUrl.getSizeList, params),
}

export const produceMaterialBomModifyRequest: CommonRequest<
  ProduceMaterialBomModify,
  ProduceMaterialBomModifyRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceMaterialBomModifyUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceMaterialBomModifyUrl.search, query),
  create: (params: ProduceMaterialBomModifyRequestParams) =>
    apiClient.post(produceMaterialBomModifyUrl.create, params),
  edit: (params: ProduceMaterialBomModifyRequestParams) =>
    apiClient.post(produceMaterialBomModifyUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(produceMaterialBomModifyUrl.detail, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceMaterialBomModifyUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(produceMaterialBomModifyUrl.invalidMasData, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceMaterialBomModifyUrl.delete, params),
  getMaterialDosage: (params: {
    prodMasId?: string
    itemId?: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [property: string]: any
  }) => apiClient.post(produceMaterialBomModifyUrl.getMaterialDosage, params),
}

export const outsourceCheckSheetRequest: CommonRequest<
  OutsourceCheckSheet,
  OutsourceCheckSheetRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceCheckSheetUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceCheckSheetUrl.search, query),
  create: (params: OutsourceCheckSheetRequestParams) =>
    apiClient.post(outsourceCheckSheetUrl.create, params),
  edit: (params: OutsourceCheckSheetRequestParams) =>
    apiClient.post(outsourceCheckSheetUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(outsourceCheckSheetUrl.detail, params),
  audit: (params: AuditRequestParams) => apiClient.post(outsourceCheckSheetUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceCheckSheetUrl.invalidMasData, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceCheckSheetUrl.delMasData, params),
  getByBarcode: (params: { barcode: string }) =>
    apiClient.post(outsourceCheckSheetUrl.getByBarcode, params),
  getSizeList: (params: { sizeId?: string; itemId?: string; prodOrderId?: string }) =>
    apiClient.post(outsourceCheckSheetUrl.getSizeList, params),
}

export const propertyCategoryRequest: CommonRequest<PropertyCategory, Partial<PropertyCategory>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(propertyCategoryUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(propertyCategoryUrl.search, query),
  create: (params: Partial<PropertyCategory>) => apiClient.post(propertyCategoryUrl.create, params),
  edit: (params: Partial<PropertyCategory>) => apiClient.post(propertyCategoryUrl.edit, params),
  detail: (params: { id: string }) => apiClient.post(propertyCategoryUrl.detail, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(propertyCategoryUrl.delete, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(propertyCategoryUrl.updateStatus, params),
}

export const propertyUsageRequest: CommonRequest<PropertyUsage, Partial<PropertyUsage>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(propertyUsageUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(propertyUsageUrl.search, query),
  create: (params: Partial<PropertyUsage>) => apiClient.post(propertyUsageUrl.create, params),
  edit: (params: Partial<PropertyUsage>) => apiClient.post(propertyUsageUrl.edit, params),
  detail: (params: { id: string }) => apiClient.post(propertyUsageUrl.detail, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(propertyUsageUrl.delete, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(propertyUsageUrl.updateStatus, params),
}

export const propertyWarehousingRegisterRequest: CommonRequest<
  PropertyWarehouseRegister,
  PropertyWarehouseRegisterRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(propertyWareHousingRegisterUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(propertyWareHousingRegisterUrl.search, query),
  getDetail: (params: { id: string }) =>
    apiClient.post(propertyWareHousingRegisterUrl.detail, params),
  create: (params: PropertyWarehouseRegisterRequestParams) =>
    apiClient.post(propertyWareHousingRegisterUrl.create, params),
  edit: (params: PropertyWarehouseRegisterRequestParams) =>
    apiClient.post(propertyWareHousingRegisterUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(propertyWareHousingRegisterUrl.delete, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(propertyWareHousingRegisterUrl.audit, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(propertyWareHousingRegisterUrl.delSlaveData, params),
  invalidMasData: (params: { id: string }) =>
    apiClient.post(propertyWareHousingRegisterUrl.invalidMasData, params),
}

export const propertyCardRequest: CommonRequest<PropertyCard, Partial<PropertyCard>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(propertyCardUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(propertyCardUrl.search, query),
  create: (params: Partial<PropertyCard>) => apiClient.post(propertyCardUrl.create, params),
  edit: (params: Partial<PropertyCard>) => apiClient.post(propertyCardUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(propertyCardUrl.detail, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(propertyCardUrl.delete, params),
  createQrCode: (params: { idList: string[] }) =>
    apiClient.post(propertyCardUrl.createQrCode, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(propertyCardUrl.updateStatus, params),
  audit: (params: AuditRequestParams) => apiClient.post(propertyCardUrl.audit, params),
}

export const propertyReceiveRequest: CommonRequest<PropertyReceive, Partial<PropertyReceive>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(propertyReceiveUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(propertyReceiveUrl.search, query),
  create: (params: Partial<PropertyReceive>) => apiClient.post(propertyReceiveUrl.create, params),
  edit: (params: Partial<PropertyReceive>) => apiClient.post(propertyReceiveUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(propertyReceiveUrl.detail, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(propertyReceiveUrl.delete, params),
  audit: (params: AuditRequestParams) => apiClient.post(propertyReceiveUrl.audit, params),
  invalid: (params: { masId: string }) => apiClient.post(propertyReceiveUrl.invalid, params),
  delSlaveData: (params: { idList: string[]; masId: string }) =>
    apiClient.post(propertyReceiveUrl.delSlaveData, params),
}

export const propertyInternalDeployRequest: CommonRequest<
  PropertyInternalDeploy,
  Partial<PropertyInternalDeploy>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(propertyInternalDeployUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(propertyInternalDeployUrl.search, query),
  create: (params: Partial<PropertyInternalDeploy>) =>
    apiClient.post(propertyInternalDeployUrl.create, params),
  edit: (params: Partial<PropertyInternalDeploy>) =>
    apiClient.post(propertyInternalDeployUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(propertyInternalDeployUrl.detail, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(propertyInternalDeployUrl.delete, params),
  audit: (params: AuditRequestParams) => apiClient.post(propertyInternalDeployUrl.audit, params),
  invalid: (params: { masId: string }) => apiClient.post(propertyInternalDeployUrl.invalid, params),
}

export const propertyScrapeRequest: CommonRequest<PropertyScrape, Partial<PropertyScrape>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(propertyScrapeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(propertyScrapeUrl.search, query),
  create: (params: Partial<PropertyScrape>) => apiClient.post(propertyScrapeUrl.create, params),
  edit: (params: Partial<PropertyScrape>) => apiClient.post(propertyScrapeUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(propertyScrapeUrl.detail, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(propertyScrapeUrl.delete, params),
  audit: (params: AuditRequestParams) => apiClient.post(propertyScrapeUrl.audit, params),
  invalid: (params: { masId: string }) => apiClient.post(propertyScrapeUrl.invalid, params),
}

export const propertyMaintainRecordRequest: CommonRequest<
  PropertyMaintainRecord,
  Partial<PropertyMaintainRecord>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(propertyMaintainRecordUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(propertyMaintainRecordUrl.search, query),
  create: (params: Partial<PropertyMaintainRecord>) =>
    apiClient.post(propertyMaintainRecordUrl.create, params),
  edit: (params: Partial<PropertyMaintainRecord>) =>
    apiClient.post(propertyMaintainRecordUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(propertyMaintainRecordUrl.detail, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(propertyMaintainRecordUrl.delete, params),
  audit: (params: AuditRequestParams) => apiClient.post(propertyMaintainRecordUrl.audit, params),
  invalid: (params: { masId: string }) => apiClient.post(propertyMaintainRecordUrl.invalid, params),
}

export const propertyBorrowRequest: CommonRequest<PropertyBorrow, Partial<PropertyBorrow>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(propertyBorrowUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(propertyBorrowUrl.search, query),
  create: (params: Partial<PropertyBorrow>) => apiClient.post(propertyBorrowUrl.create, params),
  edit: (params: Partial<PropertyBorrow>) => apiClient.post(propertyBorrowUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(propertyBorrowUrl.detail, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(propertyBorrowUrl.delete, params),
  audit: (params: AuditRequestParams) => apiClient.post(propertyBorrowUrl.audit, params),
  invalid: (params: { masId: string }) => apiClient.post(propertyBorrowUrl.invalid, params),
}

export const propertyPollingRecordRequest: CommonRequest<
  PropertyPollingRecord,
  Partial<PropertyPollingRecord>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(propertyPollingRecordUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(propertyPollingRecordUrl.search, query),
  create: (params: Partial<PropertyPollingRecord>) =>
    apiClient.post(propertyPollingRecordUrl.create, params),
  edit: (params: Partial<PropertyPollingRecord>) =>
    apiClient.post(propertyPollingRecordUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(propertyPollingRecordUrl.detail, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(propertyPollingRecordUrl.delete, params),
}

export const propertyDepartmentRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(propertyDepartmentUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(propertyDepartmentUrl.search, query),
  create: (params: Partial<PropertyDepartment>) =>
    apiClient.post(propertyDepartmentUrl.create, params),
  edit: (params: Partial<PropertyDepartment>) => apiClient.post(propertyDepartmentUrl.edit, params),
  detail: (params: { id: string }) => apiClient.post(propertyDepartmentUrl.detail, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(propertyDepartmentUrl.delete, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(propertyDepartmentUrl.updateStatus, params),
}

export const AuxiliaryTerminalDeviceRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(auxiliaryTerminalDeviceUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(auxiliaryTerminalDeviceUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(auxiliaryTerminalDeviceUrl.detail, params),
  create: (params: AuxiliaryMachineRequestParams) =>
    apiClient.post(auxiliaryTerminalDeviceUrl.create, params),
  edit: (params: AuxiliaryMachineRequestParams) =>
    apiClient.post(auxiliaryTerminalDeviceUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(auxiliaryTerminalDeviceUrl.updateStatus, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(auxiliaryTerminalDeviceUrl.delMasData, params),
  getTemplate: () =>
    apiClient.post(auxiliaryTerminalDeviceUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(auxiliaryTerminalDeviceUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(auxiliaryTerminalDeviceUrl.export, query, {
      responseType: 'blob',
    }),
}

export const materialProductAndSupplyRequest: CommonRequest<
  MaterialItem,
  MaterialItemRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialProductAndSupplyUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialProductAndSupplyUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialProductAndSupplyUrl.detail, params),
  create: (params: MaterialItemRequestParams) =>
    apiClient.post(materialProductAndSupplyUrl.create, params),
  edit: (params: MaterialItemRequestParams) =>
    apiClient.post(materialProductAndSupplyUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(materialProductAndSupplyUrl.delMasData, params),
  deleteParts: (params: { masId: string; idList: string[] }) =>
    apiClient.post(materialProductAndSupplyUrl.deleteParts, params),
  deleteFonts: (params: { masId: string; idList: string[] }) =>
    apiClient.post(materialProductAndSupplyUrl.deleteFonts, params),
  deleteStyles: (params: { masId: string; idList: string[] }) =>
    apiClient.post(materialProductAndSupplyUrl.deleteStyles, params),
  deleteBatchNumbers: (params: { masId: string; idList: string[] }) =>
    apiClient.post(materialProductAndSupplyUrl.deleteBatchNumbers, params),
  deleteTwists: (params: { masId: string; idList: string[] }) =>
    apiClient.post(materialProductAndSupplyUrl.deleteTwists, params),
  deleteColors: (params: { masId: string; idList: string[] }) =>
    apiClient.post(materialProductAndSupplyUrl.deleteColors, params),
  deleteSizes: (params: { masId: string; idList: string[] }) =>
    apiClient.post(materialProductAndSupplyUrl.deleteSizes, params),
  deleteUnits: (params: { masId: string; idList: string[] }) =>
    apiClient.post(materialProductAndSupplyUrl.deleteUnits, params),
  deleteSpecs: (params: { masId: string; idList: string[] }) =>
    apiClient.post(materialProductAndSupplyUrl.deleteSpecs, params),
  editParts: (params: MaterialItemRequestParams) =>
    apiClient.post(materialProductAndSupplyUrl.editParts, params),
  editOthers: (params: MaterialItemRequestParams) =>
    apiClient.post(materialProductAndSupplyUrl.editOthers, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(materialProductAndSupplyUrl.verify, params),
  selectItemAttributeByItemId: (params: {
    itemId: string
    itemAttriFlag: ItemAttriFlag
    menuId: string
    status?: string
  }) => apiClient.post(materialProductAndSupplyUrl.selectItemAttributeByItemId, params),
  getTemplate: (params: { type: string }) =>
    apiClient.post(materialProductAndSupplyUrl.template, params, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(materialProductAndSupplyUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(materialProductAndSupplyUrl.export, query, {
      responseType: 'blob',
    }),
}

export const materialProgramRequest: CommonRequest<MaterialProgram, MaterialProgramRequestParams> =
  {
    getList: (query: PagedRequestQuery) => apiClient.post(materialProgramUrl.list, query),
    search: (query: PagedRequestQuery) => apiClient.post(materialProgramUrl.search, query),
    create: (params: MaterialProgramRequestParams) =>
      apiClient.post(materialProgramUrl.create, params),
    edit: (params: MaterialProgramRequestParams) => apiClient.post(materialProgramUrl.edit, params),
    updateStatus: (params: { id: string; status: string }) =>
      apiClient.post(materialProgramUrl.updateStatus, params),
  }

export const materialTwistRequest: CommonRequest<MaterialTwist, MaterialTwistRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialTwistUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialTwistUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialTwistUrl.detail, params),
  create: (params: MaterialTwistRequestParams) => apiClient.post(materialTwistUrl.create, params),
  edit: (params: MaterialTwistRequestParams) => apiClient.post(materialTwistUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(materialTwistUrl.updateStatus, params),
  importData: (formData: FormData) =>
    apiClient.post(materialTwistUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getTemplate: () =>
    apiClient.post(materialTwistUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
}

export const materialSpecRequest: CommonRequest<MaterialSpec, MaterialSpecRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialSpecUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialSpecUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialSpecUrl.detail, params),
  create: (params: MaterialFontRequestParams) => apiClient.post(materialSpecUrl.create, params),
  edit: (params: MaterialFontRequestParams) => apiClient.post(materialSpecUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(materialSpecUrl.updateStatus, params),
  importData: (formData: FormData) =>
    apiClient.post(materialSpecUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getTemplate: () =>
    apiClient.post(materialSpecUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
}

export const materialBatchNumberRequest: CommonRequest<
  MaterialBatchNumber,
  MaterialBatchNumberRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialBatchNumberUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialBatchNumberUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialBatchNumberUrl.detail, params),
  create: (params: MaterialFontRequestParams) =>
    apiClient.post(materialBatchNumberUrl.create, params),
  edit: (params: MaterialFontRequestParams) => apiClient.post(materialBatchNumberUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(materialBatchNumberUrl.updateStatus, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(materialBatchNumberUrl.delMasData, params),
  importData: (formData: FormData) =>
    apiClient.post(materialBatchNumberUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getTemplate: () =>
    apiClient.post(materialBatchNumberUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
}

export const materialFontRequest: CommonRequest<MaterialFont, MaterialFontRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialFontUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialFontUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialFontUrl.detail, params),
  create: (params: MaterialFontRequestParams) => apiClient.post(materialFontUrl.create, params),
  edit: (params: MaterialFontRequestParams) => apiClient.post(materialFontUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(materialFontUrl.updateStatus, params),
}

export const materialSizeRuleRequest: CommonRequest<
  MaterialSizeRule,
  MaterialSizeRuleRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialSizeRuleUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialSizeRuleUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialSizeRuleUrl.detail, params),
  create: (params: MaterialSizeRuleRequestParams) =>
    apiClient.post(materialSizeRuleUrl.create, params),
  edit: (params: MaterialSizeRuleRequestParams) => apiClient.post(materialSizeRuleUrl.edit, params),
  editStatus: (params: { ruleName: string; status: string }) =>
    apiClient.post(materialSizeRuleUrl.updateStatus, params),
  delete: (params: { ruleName: string }) => apiClient.post(materialSizeRuleUrl.delete, params),
}

export const materialBasColorSystemRequest: CommonRequest<
  MaterialColorSystem,
  MaterialColorSystemRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialBasColorSystemUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialBasColorSystemUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialBasColorSystemUrl.detail, params),
  create: (params: MaterialColorSystemRequestParams) =>
    apiClient.post(materialBasColorSystemUrl.create, params),
  edit: (params: MaterialColorSystemRequestParams) =>
    apiClient.post(materialBasColorSystemUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(materialBasColorSystemUrl.updateStatus, params),
}

export const baseTechnicalExpertiseRequest: CommonRequest<
  BaseTechnicalExpertise,
  Partial<BaseTechnicalExpertise>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(baseTechnicalExpertiseUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(baseTechnicalExpertiseUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(baseTechnicalExpertiseUrl.detail, params),
  create: (params: Partial<BaseTechnicalExpertise>) =>
    apiClient.post(baseTechnicalExpertiseUrl.create, params),
  edit: (params: Partial<BaseTechnicalExpertise>) =>
    apiClient.post(baseTechnicalExpertiseUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(baseTechnicalExpertiseUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(baseTechnicalExpertiseUrl.updateStatus, params),
}

export const baseEmpExpertiseRequest: CommonRequest<BaseEmpExpertise, Partial<BaseEmpExpertise>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(baseEmpExpertiseUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(baseEmpExpertiseUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(baseEmpExpertiseUrl.detail, params),
  create: (params: Partial<BaseEmpExpertise>) => apiClient.post(baseEmpExpertiseUrl.create, params),
  edit: (params: Partial<BaseEmpExpertise>) => apiClient.post(baseEmpExpertiseUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(baseEmpExpertiseUrl.delMasData, params),
  // updateStatus: (params: { id: string; status: string }) =>
  //   apiClient.post(baseEmpExpertiseUrl.updateStatus, params),
}

export const materialBasItemCategoryRequest = {
  getList: (query?: { type: string }) => apiClient.post(materialBasItemCategoryUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(materialBasItemCategoryUrl.detail, params),
  create: (params: MaterialItemCategoryRequestParams) =>
    apiClient.post(materialBasItemCategoryUrl.create, params),
  edit: (params: MaterialItemCategoryRequestParams) =>
    apiClient.post(materialBasItemCategoryUrl.edit, params),
  delMasData: (params: { id: string }) =>
    apiClient.post(materialBasItemCategoryUrl.delMasData, params),
  getTemplate: () =>
    apiClient.post(materialBasItemCategoryUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(materialBasItemCategoryUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(materialBasItemCategoryUrl.export, query, {
      responseType: 'blob',
    }),
}

export const materialBasColorNumberRequest: CommonRequest<
  MaterialColorNumber,
  MaterialColorNumberRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialBasColorNumberUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialBasColorNumberUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialBasColorNumberUrl.detail, params),
  create: (params: MaterialColorNumberRequestParams) =>
    apiClient.post(materialBasColorNumberUrl.create, params),
  edit: (params: MaterialColorNumberRequestParams) =>
    apiClient.post(materialBasColorNumberUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(materialBasColorNumberUrl.updateStatus, params),
}

export const materialBasStyleRequest: CommonRequest<MaterialStyle, MaterialStyleRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialBasStyleUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialBasStyleUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialBasStyleUrl.detail, params),
  create: (params: MaterialStyleRequestParams) =>
    apiClient.post(materialBasStyleUrl.create, params),
  edit: (params: MaterialStyleRequestParams) => apiClient.post(materialBasStyleUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(materialBasStyleUrl.updateStatus, params),
}

export const materialBasPartsRequest: CommonRequest<MaterialParts, MaterialPartsRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialBasPartsUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialBasPartsUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialBasPartsUrl.detail, params),
  create: (params: MaterialPartsRequestParams) =>
    apiClient.post(materialBasPartsUrl.create, params),
  edit: (params: MaterialPartsRequestParams) => apiClient.post(materialBasPartsUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(materialBasPartsUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(materialBasPartsUrl.updateStatus, params),
}

export const materialSizeRequest: CommonRequest<MaterialSize, MaterialSizeRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialSizeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialSizeUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialSizeUrl.detail, params),
  create: (params: MaterialSizeRequestParams) => apiClient.post(materialSizeUrl.create, params),
  edit: (params: MaterialSizeRequestParams) => apiClient.post(materialSizeUrl.edit, params),
  sortMap: () => apiClient.post(materialSizeUrl.sortMap),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(materialSizeUrl.updateStatus, params),
  getTemplate: () =>
    apiClient.post(materialSizeUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(materialSizeUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(materialSizeUrl.export, query, {
      responseType: 'blob',
    }),
}

export const materialColorRequest: CommonRequest<MaterialColor, MaterialColorRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialColorUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialColorUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialColorUrl.detail, params),
  create: (params: MaterialColorRequestParams) => apiClient.post(materialColorUrl.create, params),
  edit: (params: MaterialColorRequestParams) => apiClient.post(materialColorUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(materialColorUrl.updateStatus, params),
  getTemplate: () =>
    apiClient.post(materialColorUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(materialColorUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(materialColorUrl.export, query, {
      responseType: 'blob',
    }),
}

export const materialUnitRequest: CommonRequest<MaterialUnit, MaterialUnitRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(materialUnitUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(materialUnitUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(materialUnitUrl.detail, params),
  create: (params: MaterialUnitRequestParams) => apiClient.post(materialUnitUrl.create, params),
  edit: (params: MaterialUnitRequestParams) => apiClient.post(materialUnitUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(materialUnitUrl.updateStatus, params),
}

export const classesRequest: CommonRequest<BaseClass, BaseClassRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(classUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(classUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(classUrl.detail, params),
  create: (params: BaseClassRequestParams) => apiClient.post(classUrl.create, params),
  edit: (params: BaseClassRequestParams) => apiClient.post(classUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(classUrl.updateStatus, params),
}

export const systemOrderThrowingRequest: CommonRequest<
  SystemOrderThrowing,
  Partial<SystemOrderThrowing>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(systemOrderThrowingUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(systemOrderThrowingUrl.search, query),
  // getDetail: (params: { id: string }) =>
  //   apiClient.post(systemOrderThrowingUrl.detail, params),
  create: (params: BaseClassRequestParams) => apiClient.post(systemOrderThrowingUrl.create, params),
  edit: (params: BaseClassRequestParams) => apiClient.post(systemOrderThrowingUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(systemOrderThrowingUrl.delMasData, params),
  // updateStatus: (params: { id: string; status: string }) =>
  //   apiClient.post(systemOrderThrowingUrl.updateStatus, params),
}

export const systemSupplementaryThrowingRequest: CommonRequest<
  SystemSupplementaryThrowing,
  Partial<SystemSupplementaryThrowing>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(systemSupplementaryThrowingUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(systemSupplementaryThrowingUrl.search, query),
  // getDetail: (params: { id: string }) =>
  //   apiClient.post(systemSupplementaryThrowingUrl.detail, params),
  create: (params: BaseClassRequestParams) =>
    apiClient.post(systemSupplementaryThrowingUrl.create, params),
  edit: (params: BaseClassRequestParams) =>
    apiClient.post(systemSupplementaryThrowingUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(systemSupplementaryThrowingUrl.delMasData, params),
  // updateStatus: (params: { id: string; status: string }) =>
  //   apiClient.post(systemSupplementaryThrowingUrl.updateStatus, params),
}

export const produceProcessTypeRequest: CommonRequest<
  ProduceProcessType,
  ProduceProcessTypeRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceProcessTypeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceProcessTypeUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(produceProcessTypeUrl.detail, params),
  create: (params: ProduceProcessTypeRequestParams) =>
    apiClient.post(produceProcessTypeUrl.create, params),
  edit: (params: ProduceProcessTypeRequestParams) =>
    apiClient.post(produceProcessTypeUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(produceProcessTypeUrl.updateStatus, params),
}

export const produceProcessNodeRequest: CommonRequest<
  ProduceProcessNode,
  ProduceProcessNodeRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceProcessNodeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceProcessNodeUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(produceProcessNodeUrl.detail, params),
  create: (params: ProduceProcessNodeRequestParams) =>
    apiClient.post(produceProcessNodeUrl.create, params),
  edit: (params: ProduceProcessNodeRequestParams) =>
    apiClient.post(produceProcessNodeUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(produceProcessNodeUrl.updateStatus, params),
}

export const produceProcessRequest: CommonRequest<ProduceProcess, ProduceProcessRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceProcessUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceProcessUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(produceProcessUrl.detail, params),
  create: (params: ProduceProcessRequestParams) => apiClient.post(produceProcessUrl.create, params),
  edit: (params: ProduceProcessRequestParams) => apiClient.post(produceProcessUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(produceProcessUrl.updateStatus, params),
  getTemplate: () =>
    apiClient.post(produceProcessUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(produceProcessUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(produceProcessUrl.export, query, {
      responseType: 'blob',
    }),
}

export const proofingMasterRequest: CommonRequest<ProofingMaster, Partial<ProofingMaster>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingMasterUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingMasterUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingMasterUrl.detail, params),
  create: (params: Partial<ProofingMaster>) => apiClient.post(proofingMasterUrl.create, params),
  edit: (params: Partial<ProofingMaster>) => apiClient.post(proofingMasterUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingMasterUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(proofingMasterUrl.updateStatus, params),
}

export const produceTechDyeingRequest: CommonRequest<
  ProduceTechDyeing,
  Partial<ProduceTechDyeing>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceTechDyeingUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceTechDyeingUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(produceTechDyeingUrl.detail, params),
  create: (params: Partial<ProduceTechDyeing>) =>
    apiClient.post(produceTechDyeingUrl.create, params),
  edit: (params: Partial<ProduceTechDyeing>) => apiClient.post(produceTechDyeingUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(produceTechDyeingUrl.updateStatus, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceTechDyeingUrl.delMasData, params),
  getTemplate: () =>
    apiClient.post(produceTechDyeingUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(produceTechDyeingUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(produceTechDyeingUrl.export, query, {
      responseType: 'blob',
    }),
}

export const produceTechLevelRequest: CommonRequest<
  ProduceTechLevel,
  ProduceTechLevelRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceTechLevelUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceTechLevelUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(produceTechLevelUrl.detail, params),
  create: (params: ProduceTechLevelRequestParams) =>
    apiClient.post(produceTechLevelUrl.create, params),
  edit: (params: ProduceTechLevelRequestParams) => apiClient.post(produceTechLevelUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(produceTechLevelUrl.updateStatus, params),
}

export const produceQualityInspectionRequest: CommonRequest<
  ProduceQualityInspection,
  ProduceQualityInspectionRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceQualityInspectionUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceQualityInspectionUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(produceQualityInspectionUrl.detail, params),
  create: (params: ProduceQualityInspectionRequestParams) =>
    apiClient.post(produceQualityInspectionUrl.create, params),
  edit: (params: ProduceQualityInspectionRequestParams) =>
    apiClient.post(produceQualityInspectionUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceQualityInspectionUrl.deleteMas, params),
  deleteSlave: (params: { idList: string[]; masId: string }) =>
    apiClient.post(produceQualityInspectionUrl.delSlaveData, params),
  // 添加审核方法
  audit: (params: AuditRequestParams) => apiClient.post(produceQualityInspectionUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(produceQualityInspectionUrl.invalidMasData, params),
}

export const produceQualityInspectionTypeRequest: CommonRequest<
  ProduceQualityInspectionType,
  ProduceQualityInspectionTypeRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(produceQualityInspectionTypeUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceQualityInspectionTypeUrl.search, query),
  getDetail: (params: { id: string }) =>
    apiClient.post(produceQualityInspectionTypeUrl.detail, params),
  create: (params: ProduceQualityInspectionTypeRequestParams) =>
    apiClient.post(produceQualityInspectionTypeUrl.create, params),
  edit: (params: ProduceQualityInspectionTypeRequestParams) =>
    apiClient.post(produceQualityInspectionTypeUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(produceQualityInspectionTypeUrl.updateStatus, params),
  //   getTemplate: () =>
  //     apiClient.post(materialColorUrl.template, null, {
  //       headers: {
  //         'Content-Type':
  //           'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  //       },
  //       responseType: 'blob',
  //     }),
  //   importData: (formData: FormData) =>
  //     apiClient.post(materialColorUrl.import, formData, {
  //       headers: { 'Content-Type': 'multipart/form-data' },
  //     }),
  //   exportData: (query: PagedRequestQuery) =>
  //     apiClient.post(materialColorUrl.export, query, {
  //       responseType: 'blob',
  //     }),
}

export const ProduceInspectionItemRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceInspectionItemUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceInspectionItemUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(produceInspectionItemUrl.detail, params),
  create: (params: ProduceInspectionItemRequestParams) =>
    apiClient.post(produceInspectionItemUrl.create, params),
  edit: (params: ProduceInspectionItemRequestParams) =>
    apiClient.post(produceInspectionItemUrl.create, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceInspectionItemUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(produceInspectionItemUrl.updateStatus, params),
  checkCodeUnique: (params: { code: string }) =>
    apiClient.post(produceInspectionItemUrl.checkCodeUnique, params),
  checkNameUnique: (params: { name: string }) =>
    apiClient.post(produceInspectionItemUrl.checkNameUnique, params),
}

export const proofingNodeRequest: CommonRequest<ProofingNode, ProofingNodeRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingNodeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingNodeUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingNodeUrl.detail, params),
  create: (params: ProofingNodeRequestParams) => apiClient.post(proofingNodeUrl.create, params),
  edit: (params: ProofingNodeRequestParams) => apiClient.post(proofingNodeUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(proofingNodeUrl.updateStatus, params),
}

export const proofingIssuingRequest: CommonRequest<ProofingIssuing, ProofingIssuingRequestParams> =
  {
    getList: (query: PagedRequestQuery) => apiClient.post(proofingIssuingUrl.list, query),
    search: (query: PagedRequestQuery) => apiClient.post(proofingIssuingUrl.search, query),
    getDetail: (params: { id: string }) => apiClient.post(proofingIssuingUrl.detail, params),
    getBatchDetail: (params: PagedRequestQuery & { pfApplyId: string }) =>
      apiClient.post(proofingIssuingUrl.batchDetail, params),
    create: (params: ProofingIssuingRequestParams) =>
      apiClient.post(proofingIssuingUrl.create, params),
    edit: (params: ProofingIssuingRequestParams) => apiClient.post(proofingIssuingUrl.edit, params),
    delMasData: (params: { idList: string[] }) =>
      apiClient.post(proofingIssuingUrl.delMasData, params),
    delSlaveData: (params: { idList: string[]; masId: string }) =>
      apiClient.post(proofingIssuingUrl.delSlaveData, params),
    updateStatus: (params: { id: string; status: string }) =>
      apiClient.post(proofingIssuingUrl.updateStatus, params),
    issueCard: (params: { id: string; rfidId: string }) =>
      apiClient.post(proofingIssuingUrl.issueCard, params),
    backProcedure: (params: { applyId: string }) =>
      apiClient.post(proofingIssuingUrl.backProcedure, params),
    saveBackProcedure: (params: { applyId: string; sewingProcessList: ProofingBackProcedure[] }) =>
      apiClient.post(proofingIssuingUrl.saveBackProcedure, params),
    audit: (params: AuditRequestParams) => apiClient.post(proofingIssuingUrl.audit, params),
    invalidMasData: (params: { idList: string[] }) =>
      apiClient.post(proofingIssuingUrl.invalidMasData, params),
    callBackProofing: (params: ProofingIssuingRequestParams) =>
      apiClient.post(proofingIssuingUrl.callBackProofing, params),
    callBackProofingDetail: (params: ProofingIssuingRequestParams) =>
      apiClient.post(proofingIssuingUrl.callBackProofingDetail, params),
  }

export const proofingProcessPriceRequest: CommonRequest<
  ProofingProcessPrice,
  ProofingProcessPriceRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingProcessPriceUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingProcessPriceUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingProcessPriceUrl.detail, params),
  create: (params: ProofingProcessPriceRequestParams) =>
    apiClient.post(proofingProcessPriceUrl.create, params),
  edit: (params: ProofingProcessPriceRequestParams) =>
    apiClient.post(proofingProcessPriceUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingProcessPriceUrl.delMasData, params),
  delSlaveData: (params: { idList: string[]; masId: string }) =>
    apiClient.post(proofingProcessPriceUrl.delSlaveData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(proofingProcessPriceUrl.updateStatus, params),
}

export const proofingStyleRequest: CommonRequest<ProofingStyle, ProofingStyleRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingStyleUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingStyleUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingStyleUrl.detail, params),
  create: (params: ProofingStyleRequestParams) => apiClient.post(proofingStyleUrl.create, params),
  edit: (params: ProofingStyleRequestParams) => apiClient.post(proofingStyleUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(proofingStyleUrl.updateStatus, params),
}

export const proofingTypeRequest: CommonRequest<ProofingType, ProofingTypeRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingTypeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingTypeUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingTypeUrl.detail, params),
  create: (params: ProofingTypeRequestParams) => apiClient.post(proofingTypeUrl.create, params),
  edit: (params: ProofingTypeRequestParams) => apiClient.post(proofingTypeUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(proofingTypeUrl.updateStatus, params),
}

export const proofingProcessRequest: CommonRequest<ProofingProcess, ProofingProcessRequestParams> =
  {
    getList: (query: PagedRequestQuery) => apiClient.post(proofingProcessUrl.list, query),
    search: (query: PagedRequestQuery) => apiClient.post(proofingProcessUrl.search, query),
    getDetail: (params: { id: string }) => apiClient.post(proofingProcessUrl.detail, params),
    create: (params: ProofingProcessRequestParams) =>
      apiClient.post(proofingProcessUrl.create, params),
    edit: (params: ProofingProcessRequestParams) => apiClient.post(proofingProcessUrl.edit, params),
    updateStatus: (params: { id: string; status: string }) =>
      apiClient.post(proofingProcessUrl.updateStatus, params),
  }

export const fileStorageRequest = {
  folderList: (query: PagedRequestQuery) => apiClient.post(fileStorageUrl.folderList, query),
  fileList: (query: PagedRequestQuery) => apiClient.post(fileStorageUrl.fileList, query),
  createBucket: (params: Partial<FileStorage>) =>
    apiClient.post(fileStorageUrl.createBucket, params),
  createFolder: (params: Partial<FileStorage>) =>
    apiClient.post(fileStorageUrl.createFolder, params),
  uploadFile: (params: FormData) =>
    apiClient.post(fileStorageUrl.uploadFile, params, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  remove: (params: { idList: string[] }) => apiClient.post(fileStorageUrl.remove, params),
}

export const proofingBackRequest: CommonRequest<
  ProofingBackSewing,
  ProofingBackSewingRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingBackUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingBackUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingBackUrl.detail, params),
  copyWholeBill: (params: { id: string }) => apiClient.post(proofingBackUrl.copyWholeBill, params),
  create: (params: ProofingBackSewingRequestParams) =>
    apiClient.post(proofingBackUrl.create, params),
  edit: (params: ProofingBackSewingRequestParams) => apiClient.post(proofingBackUrl.edit, params),
  backSave: (params: ProofingBackSewingRequestParams) =>
    apiClient.post(proofingBackUrl.backSave, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(proofingBackUrl.delMasData, params),
  findBomByApplyId: (params: { masId: string }) =>
    apiClient.post(proofingBackUrl.findBomByApplyId, params),
  genDtlsTwoDimensional: (params: ProofingBackSewingRequestParams) =>
    apiClient.post(proofingBackUrl.genDtlsTwoDimensional, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingBackUrl.delDtl, params),
  delComponent: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingBackUrl.delComponent, params),
  delQuoted: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingBackUrl.delQuoted, params),
  delBackSewings: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingBackUrl.delBackSewings, params),
  audit: (params: AuditRequestParams) => apiClient.post(proofingBackUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingBackUrl.invalidMasData, params),
  placeTask: (params: { id: string; prodReceptCompId: string }) =>
    apiClient.post(proofingBackUrl.placeTask, params),
  reverseTask: (params: { id: string }) => apiClient.post(proofingBackUrl.reverseTask, params),
  sign: (params: { developmentSigned: string; developmentSignedName: string }) =>
    apiClient.post(proofingBackUrl.sign, params),
  selectProofingMaker: (params: { masterPatternMakerId: string }) =>
    apiClient.post(proofingBackUrl.selectProofingMaker, params),
  platenAssign: (params: { masterPatternMakerId: string; billNo: string; userId: string }) =>
    apiClient.post(proofingBackUrl.platenAssign, params),
}

export const proofingApplyRequest: CommonRequest<ProofingApply, ProofingApplyRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingApplyUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingApplyUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingApplyUrl.detail, params),
  copyWholeBill: (params: { id: string }) => apiClient.post(proofingApplyUrl.copyWholeBill, params),
  create: (params: ProofingApplyRequestParams) => apiClient.post(proofingApplyUrl.create, params),
  edit: (params: ProofingApplyRequestParams) => apiClient.post(proofingApplyUrl.edit, params),
  backSave: (params: ProofingApplyRequestParams) =>
    apiClient.post(proofingApplyUrl.backSave, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(proofingApplyUrl.delMasData, params),
  findBomByApplyId: (params: { masId: string }) =>
    apiClient.post(proofingApplyUrl.findBomByApplyId, params),
  genDtlsTwoDimensional: (params: ProofingApplyRequestParams) =>
    apiClient.post(proofingApplyUrl.genDtlsTwoDimensional, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingApplyUrl.delDtl, params),
  delComponent: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingApplyUrl.delComponent, params),
  delQuoted: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingApplyUrl.delQuoted, params),
  delBackSewings: (params: { masId: string; idList: string[] }) =>
    apiClient.post(proofingApplyUrl.delBackSewings, params),
  audit: (params: AuditRequestParams) => apiClient.post(proofingApplyUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingApplyUrl.invalidMasData, params),
  placeTask: (params: { id: string; prodReceptCompId: string }) =>
    apiClient.post(proofingApplyUrl.placeTask, params),
  reverseTask: (params: { id: string }) => apiClient.post(proofingApplyUrl.reverseTask, params),
  getProofingArtifactPrintData: (params: { id: string }) =>
    apiClient.post(proofingApplyUrl.getProofingArtifactPrintData, params),
  sign: (params: { developmentSigned: string; developmentSignedName: string }) =>
    apiClient.post(proofingApplyUrl.sign, params),
  selectProofingMaker: (params: { masterPatternMakerId: string }) =>
    apiClient.post(proofingApplyUrl.selectProofingMaker, params),
  platenAssign: (params: { masterPatternMakerId: string; billNo: string; userId: string }) =>
    apiClient.post(proofingApplyUrl.platenAssign, params),
  reversePlatenAssign: (params: { billId: string; approvalId?: string }) =>
    apiClient.post(proofingApplyUrl.reversePlatenAssign, params),
  uploadImg: (formData: FormData) =>
    apiClient.post(proofingApplyUrl.uploadImg, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  patternAssignment: (params: { userId: string; sampStyleId: string }) =>
    apiClient.post(proofingApplyUrl.patternAssignment, params),
  getBillConfig: (params: { menuId: string }) =>
    apiClient.post(proofingFrontOutputUrl.getBillConfig, params),
  applyBomList: (query: PagedRequestQuery) => apiClient.post(proofingApplyUrl.applyBomList, query),
}
export const proofingDyeRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingDyeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingDyeUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingDyeUrl.detail, params),
  create: (params: ProofingApply) => apiClient.post(proofingDyeUrl.create, params),
  edit: (query: ProofingApply) => apiClient.post(proofingDyeUrl.edit, query),
  remove: (params: { idList: string[] }) => apiClient.post(proofingDyeUrl.remove, params),
  audit: (params: AuditRequestParams) => apiClient.post(proofingDyeUrl.audit, params),
  selectPartsData: (params: { proofingId: string }) =>
    apiClient.post(proofingDyeUrl.selectPartsData, params),
  recordList: (params: { id: string }) => apiClient.post(proofingDyeUrl.recordList, params),
}

export const produceProcessFlowSubRequest: CommonRequest<
  ProduceProcessFlowSub,
  Partial<ProduceProcessFlowSub>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceProcessFlowSubUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceProcessFlowSubUrl.search, query),
  create: (params: Partial<ProduceProcessFlowSub>) =>
    apiClient.post(produceProcessFlowSubUrl.create, params),
  edit: (params: Partial<ProduceProcessFlowSub>) =>
    apiClient.post(produceProcessFlowSubUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceProcessFlowSubUrl.delMasData, params),
}

export const produceProcessFlowRequest: CommonRequest<
  ProduceProcessFlow,
  ProduceProcessFlowRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceProcessFlowUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceProcessFlowUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(produceProcessFlowUrl.detail, params),
  create: (params: ProduceProcessFlowRequestParams) =>
    apiClient.post(produceProcessFlowUrl.create, params),
  edit: (params: ProduceProcessFlowRequestParams) =>
    apiClient.post(produceProcessFlowUrl.edit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceProcessFlowUrl.delMasData, params),
  invalid: (params: { masId: string }) => apiClient.post(produceProcessFlowUrl.invalid, params),
  delSlaveData: (params: { idList: string[]; masId: string }) =>
    apiClient.post(produceProcessFlowUrl.delSlaveData, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceProcessFlowUrl.audit, params),
  getProduceOrderList: (query: PagedRequestQuery) =>
    apiClient.post(produceProcessFlowUrl.produceOrderList, query),
  getTemplate: () =>
    apiClient.post(produceProcessFlowUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(produceProcessFlowUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
}

export const proofingSummaryRequest: BaseCommonRequest<ProofingApply, ProofingApplyRequestParams> =
  {
    getList: (query: PagedRequestQuery) => apiClient.post(proofingApplyUrl.summary, query),
    search: (query: PagedRequestQuery) => apiClient.post(proofingApplyUrl.summary, query),
  }

export const purchaseOrderModifySummaryRequest: BaseCommonRequest<
  PurchaseOrderModify,
  PurchaseOrderModifyRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(purchaseOrderModifyUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(purchaseOrderModifyUrl.summary, query),
}

export const purchaseMaterialSummaryRequest: BaseCommonRequest<
  PurchaseMaterialPlan,
  PurchaseMaterialPlanRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(purchaseMaterialPlanUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(purchaseMaterialPlanUrl.summary, query),
}

export const prodTaskSelectTaskListRequest: BaseCommonRequest<
  ProduceTaskDtl,
  Partial<ProduceTaskDtl>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(prodTaskSelectTaskListUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(prodTaskSelectTaskListUrl.list, query),
}

export const proofingBackActionRecordRequest: CommonRequest<
  ProofingBackSewing,
  Partial<ProofingBackSewing>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingBackActionRecordUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingBackActionRecordUrl.list, query),
  create: (params: Partial<ProofingBackSewing>) =>
    apiClient.post(proofingBackActionRecordUrl.create, params),
  edit: (params: Partial<ProofingBackSewing>) =>
    apiClient.post(proofingBackActionRecordUrl.edit, params),
}

export const proofingProgressTrackingRequest: BaseCommonRequest<RowData, Partial<RowData>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingProgressTrackingUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingProgressTrackingUrl.list, query),
}

export const baseMonthlySamplePaySummaryRequest: BaseCommonRequest<
  BaseMonthlySamplePay,
  BaseMonthlySamplePayRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(baseMonthlySamplePayUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(baseMonthlySamplePayUrl.summary, query),
}

export const produceTaskSummaryRequest: BaseCommonRequest<
  ScheduleProduceTaskDTO,
  ScheduleProduceTaskDTORequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(scheduleProduceTaskUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(scheduleProduceTaskUrl.summary, query),
}

export const produceSewingSchedulingCompletionRequest: BaseCommonRequest<
  ScheduleProduceTaskDTO,
  ScheduleProduceTaskDTORequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(produceSewingSchedulingCompletionUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceSewingSchedulingCompletionUrl.search, query),
}

export const purchaseInBoundRewindSummaryRequest: BaseCommonRequest<
  PurchaseInBoundRewindSummary,
  Partial<PurchaseInBoundRewindSummary>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(purchaseInBoundRewindSummaryUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(purchaseInBoundRewindSummaryUrl.search, query),
}

export const workshopPickupRewindSummaryRequest: BaseCommonRequest<
  WorkshopPickupRewindSummary,
  Partial<WorkshopPickupRewindSummary>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(workshopPickupRewindSummaryUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(workshopPickupRewindSummaryUrl.search, query),
}

export const sewingSchedulingIssuingSummaryRequest: BaseCommonRequest<
  SewingSchedulingIssuingSummary,
  Partial<SewingSchedulingIssuingSummary>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(sewingSchedulingIssuingSummaryUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(sewingSchedulingIssuingSummaryUrl.search, query),
}

export const weavingMachineSchedulingRequest: BaseCommonRequest<
  KeyValuePair,
  Partial<KeyValuePair>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(weavingMachineSchedulingUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(weavingMachineSchedulingUrl.search, query),
  getProduceMachineScheduling: (query: PagedRequestQuery) =>
    apiClient.post(weavingMachineSchedulingUrl.getProduceMachineScheduling, query),
}
export const proofingMachineSchedulingRequest: BaseCommonRequest<
  KeyValuePair,
  Partial<KeyValuePair>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingMachineSchedulingUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingMachineSchedulingUrl.search, query),
  getProduceMachineScheduling: (query: PagedRequestQuery) =>
    apiClient.post(proofingMachineSchedulingUrl.getProduceMachineScheduling, query),
}

export const outsourceDyeProgressRequest: BaseCommonRequest<
  OutsourceDyeProgress,
  Partial<OutsourceDyeProgress>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceDyeProgressUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceDyeProgressUrl.list, query),
}

export const produceSewingReworkSummaryRequest: BaseCommonRequest<
  ProduceSewingRework,
  Partial<ProduceSewingRework>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceSewingReworkUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceSewingReworkUrl.summary, query),
}

export const outsourceCheckReworkSummaryRequest: BaseCommonRequest<
  OutsourceCheckRework,
  Partial<OutsourceCheckRework>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceCheckReworkUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceCheckReworkUrl.summary, query),
}

export const warehouseDeployInBoundOutBoundVerifyRequest: BaseCommonRequest<
  WarehouseDeployInBoundOutBoundVerify,
  Partial<WarehouseDeployInBoundOutBoundVerify>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseDeployInBoundOutBoundVerifyUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseDeployInBoundOutBoundVerifyUrl.list, query),
}

export const purchaseInBoundVerifyRequest: BaseCommonRequest<
  PurchaseInBoundVerify,
  Partial<PurchaseInBoundVerify>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(purchaseInBoundVerifyUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(purchaseInBoundVerifyUrl.list, query),
}

export const purchaseInBoundVerifySheetRequest: BaseCommonRequest<
  PurchaseInBoundVerify,
  Partial<PurchaseInBoundVerify>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(purchaseInBoundVerifySheetUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(purchaseInBoundVerifySheetUrl.list, query),
}

export const outsourceIncomingMaterialProcessingOutBoundSummaryRequest: BaseCommonRequest<
  OutsourceIncomingMaterialProcessingOutBoundDtl,
  Partial<OutsourceIncomingMaterialProcessingOutBoundDtl>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOutBoundUrl.summary, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOutBoundUrl.summary, query),
}

export const outsourceIncomingMaterialProcessingInBoundSummaryRequest: BaseCommonRequest<
  OutsourceIncomingMaterialProcessingInBoundDtl,
  Partial<OutsourceIncomingMaterialProcessingInBoundDtl>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingInBoundUrl.summary, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingInBoundUrl.summary, query),
}

export const outsourceIncomingMaterialProcessingOrderSummaryRequest: BaseCommonRequest<
  OutsourceIncomingMaterialProcessingOrderDtl,
  Partial<OutsourceIncomingMaterialProcessingOrderDtl>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.summary, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.summary, query),
}

export const outsourceIncomingMaterialProcessingOrderMaterialSummaryRequest: BaseCommonRequest<
  OutsourceIncomingMaterialProcessingOrderMaterialDtl,
  Partial<OutsourceIncomingMaterialProcessingOrderMaterialDtl>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.summaryMaterial, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(outsourceIncomingMaterialProcessingOrderUrl.summaryMaterial, query),
}

export const outsourceInBoundOutBoundVerifyRequest: BaseCommonRequest<
  OutsourceInBoundOutBoundVerify,
  Partial<OutsourceInBoundOutBoundVerify>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceInBoundOutBoundUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceInBoundOutBoundUrl.search, query),
}

export const outsourceOrderOutBoundVerifyRequest: BaseCommonRequest<
  OutsourceOrderOutBoundVerify,
  Partial<OutsourceOrderOutBoundVerify>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceOrderOutBoundUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceOrderOutBoundUrl.search, query),
}

export const outsourceOrderInBoundVerifyRequest: BaseCommonRequest<
  OutsourceOrderInBoundVerify,
  Partial<OutsourceOrderInBoundVerify>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceOrderInBoundUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceOrderInBoundUrl.search, query),
}

export const proofingBackOutputSummaryRequest: BaseCommonRequest<
  ProofingApply,
  ProofingApplyRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingBackOutputUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingBackOutputUrl.summary, query),
}

export const produceWeavingDeliverySummaryRequest: BaseCommonRequest<
  ProduceWeavingDelivery,
  Partial<ProduceWeavingDelivery>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceWeavingDeliveryUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceWeavingDeliveryUrl.summary, query),
}

export const produceWhiteBilletInspectionSummaryRequest: BaseCommonRequest<
  ProduceWhiteBilletInspection,
  Partial<ProduceWhiteBilletInspection>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(produceWhiteBilletInspectionUrl.summary, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceWhiteBilletInspectionUrl.summary, query),
}

export const produceWhiteBilletInspectionDefectiveSummaryRequest: BaseCommonRequest<
  ProduceWhiteBilletInspection,
  Partial<ProduceWhiteBilletInspection>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(produceWhiteBilletInspectionUrl.defectiveSummary, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceWhiteBilletInspectionUrl.defectiveSummary, query),
}

export const warehouseInBoundWorkshopRejectionSummaryRequest: BaseCommonRequest<
  WarehouseInBoundWorkshopRejection,
  WarehouseInBoundWorkshopRejectionRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.summary, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseInBoundWorkshopRejectionUrl.summary, query),
}

export const warehouseOutBoundWorkshopPickupSummaryRequest: BaseCommonRequest<
  WarehouseOutBoundWorkshopPickup,
  WarehouseOutBoundWorkshopPickupRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.summary, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseOutBoundWorkshopPickupUrl.summary, query),
}

export const warehouseWorkshopPickupShortageSummaryRequest: BaseCommonRequest<
  WorkshopPickupShortageSummary,
  Partial<WorkshopPickupShortageSummary>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseWorkshopPickupShortageSummaryUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseWorkshopPickupShortageSummaryUrl.search, query),
}

export const outsourceProcessingPriceSummaryRequest: BaseCommonRequest<
  OutsourceProcessingPrice,
  OutsourceProcessingPriceRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceProcessingPriceUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceProcessingPriceUrl.summary, query),
}

export const outsourceInBoundSummaryRequest: BaseCommonRequest<
  OutsourceInBound,
  OutsourceInBoundRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceInBoundUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceInBoundUrl.summary, query),
}

export const outsourceOutBoundMaterialSummaryRequest: BaseCommonRequest<
  OutsourceOutBoundMaterial,
  OutsourceOutBoundMaterialRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(outsourceOutBoundMaterialUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceOutBoundMaterialUrl.summary, query),
}

export const outsourceInBoundMaterialSummaryRequest: BaseCommonRequest<
  OutsourceInBoundMaterial,
  OutsourceInBoundMaterialRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceInBoundMaterialUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceInBoundMaterialUrl.summary, query),
}

export const outsourceOutBoundSummaryRequest: BaseCommonRequest<
  OutsourceOutBound,
  OutsourceOutBoundRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceOutBoundUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceOutBoundUrl.summary, query),
}

export const outsourceOrderSummaryRequest: BaseCommonRequest<
  OutsourceOrder,
  OutsourceOrderRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceOrderUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceOrderUrl.summary, query),
}

export const outsourceMaterialOrderSummaryRequest: BaseCommonRequest<
  OutsourceMaterialOrder,
  OutsourceMaterialOrderRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(outsourceMaterialOrderUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(outsourceMaterialOrderUrl.summary, query),
}

export const proofingYieldRequest: BaseCommonRequest<ProofingYield, ProofingYieldRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingYieldUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingYieldUrl.list, query),
  delMasData: (params: ProofingYieldRequestParams) =>
    apiClient.post(proofingYieldUrl.delMasData, params),
}

export const proofingDyeEmitComparisonRequest: BaseCommonRequest<
  ProofingDyeEmitComparison,
  ProofingDyeEmitComparisonRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingDyeEmitComparisonUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingDyeEmitComparisonUrl.list, query),
}

export const proofingSummaryIssuingRequest: BaseCommonRequest<
  ProofingSummaryIssuing,
  ProofingSummaryIssuingRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingSummaryIssuingUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingSummaryIssuingUrl.list, query),
}

export const proofingBackReportRequest: BaseCommonRequest<
  ProofingBackReport,
  ProofingBackReportRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingBackReportUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingBackReportUrl.list, query),
  getBillConfig: (params: { menuId: string }) =>
    apiClient.post(proofingBackReportUrl.billConfig, params),
  scanCannotChange: (params: { barcode: string; procedureId?: string }) =>
    apiClient.post(proofingBackReportUrl.scanCannotChange, params),
  scanCanChange: (params: { barcode: string; procedureId?: string }) =>
    apiClient.post(proofingBackReportUrl.scanCanChange, params),
  save: (params: ProofingBackReport) => apiClient.post(proofingBackReportUrl.edit, params),
}

export const proofingBackQualityRequest: CommonRequest<
  ProofingBackReport,
  ProofingBackReportRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingBackQualityUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(proofingBackQualityUrl.detail, params),
  create: (params: Partial<ProofingBackReport>) =>
    apiClient.post(proofingBackQualityUrl.edit, params),
  edit: (params: Partial<ProofingBackReport>) =>
    apiClient.post(proofingBackQualityUrl.edit, params),
  search: (query: PagedRequestQuery) => apiClient.post(proofingBackQualityUrl.list, query),
  getBillConfig: (params: { menuId: string }) =>
    apiClient.post(proofingBackQualityUrl.billConfig, params),
  scan: (params: { barcode: string; procedureId?: string }) =>
    apiClient.post(proofingBackQualityUrl.scan, params),
  submit: (params: ProofingBackQualitySubmit) =>
    apiClient.post(proofingBackQualityUrl.submit, params),
}

export const proofingBackReportHistoryRequest: BaseCommonRequest<
  ProofingBackReport,
  ProofingBackReportRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingBackReportUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingBackReportUrl.list, query),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingBackReportUrl.delMasData, params),
  audit: (params: AuditRequestParams) => apiClient.post(proofingBackReportUrl.audit, params),
}

export const proofingDyeRecoveryComparisonRequest: BaseCommonRequest<
  ProofingDyeRecoveryComparison,
  ProofingDyeRecoveryComparisonRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(proofingDyeRecoveryComparisonUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(proofingDyeRecoveryComparisonUrl.list, query),
}

export const proofingWeavingReportRequest: CommonRequest<
  ProduceWeavingDelivery,
  Partial<ProduceWeavingDelivery>
> = {
  getByBarcode: (params: { barcode?: string; compId?: string; deptId?: string }) =>
    apiClient.post(proofingWeavingReportUrl.getByBarcode, params),
  create: (params: Partial<ProduceWeavingDelivery>) =>
    apiClient.post(proofingWeavingReportUrl.create, params),
  getList: (params: PagedRequestQuery) => apiClient.post(proofingWeavingReportUrl.list, params),
  search: (params: PagedRequestQuery) => apiClient.post(proofingWeavingReportUrl.search, params),
  edit: (params: Partial<ProduceWeavingDelivery>) =>
    apiClient.post(proofingWeavingReportUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(proofingWeavingReportUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingWeavingReportUrl.invalidMasData, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingWeavingReportUrl.delMasData, params),
}

export const produceWeavingDeliveryRequest: CommonRequest<
  ProduceWeavingDelivery,
  Partial<ProduceWeavingDelivery>
> = {
  getByBarcode: (params: { barcode?: string; compId?: string; deptId?: string }) =>
    apiClient.post(produceWeavingDeliveryUrl.getByBarcode, params),
  create: (params: Partial<ProduceWeavingDelivery>) =>
    apiClient.post(produceWeavingDeliveryUrl.create, params),
  getList: (params: PagedRequestQuery) => apiClient.post(produceWeavingDeliveryUrl.list, params),
  search: (params: PagedRequestQuery) => apiClient.post(produceWeavingDeliveryUrl.search, params),
  edit: (params: Partial<ProduceWeavingDelivery>) =>
    apiClient.post(produceWeavingDeliveryUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceWeavingDeliveryUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(produceWeavingDeliveryUrl.invalidMasData, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceWeavingDeliveryUrl.delMasData, params),
}

export const produceWeavingPatrolRequest: CommonRequest<
  ProduceWeavingPatrol,
  Partial<ProduceWeavingPatrol>
> = {
  getByBarcode: (params: { barcode?: string; compId?: string; deptId?: string }) =>
    apiClient.post(produceWeavingPatrolUrl.getByBarcode, params),
  create: (params: Partial<ProduceWeavingPatrol>) =>
    apiClient.post(produceWeavingPatrolUrl.create, params),
  getList: (params: PagedRequestQuery) => apiClient.post(produceWeavingPatrolUrl.list, params),
  getDetail: (params: { id: string }) => apiClient.post(produceWeavingPatrolUrl.detail, params),
  search: (params: PagedRequestQuery) => apiClient.post(produceWeavingPatrolUrl.search, params),
  edit: (params: Partial<ProduceWeavingPatrol>) =>
    apiClient.post(produceWeavingPatrolUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceWeavingPatrolUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceWeavingPatrolUrl.delMasData, params),
  invalid: (params: { masId: string }) => apiClient.post(produceWeavingPatrolUrl.invalid, params),
}

export const outsourceCheckReworkRequest: CommonRequest<
  OutsourceCheckRework,
  Partial<OutsourceCheckRework>
> = {
  create: (params: Partial<OutsourceCheckRework>) =>
    apiClient.post(outsourceCheckReworkUrl.create, params),
  getList: (params: PagedRequestQuery) => apiClient.post(outsourceCheckReworkUrl.list, params),
  search: (params: PagedRequestQuery) => apiClient.post(outsourceCheckReworkUrl.search, params),
  edit: (params: Partial<OutsourceCheckRework>) =>
    apiClient.post(outsourceCheckReworkUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(outsourceCheckReworkUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceCheckReworkUrl.invalidMasData, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(outsourceCheckReworkUrl.delMasData, params),
  getDetail: (params: { id: string }) => apiClient.post(outsourceCheckReworkUrl.detail, params),
}

export const produceSewingReworkRequest: CommonRequest<
  ProduceSewingRework,
  Partial<ProduceSewingRework>
> = {
  create: (params: Partial<ProduceSewingRework>) =>
    apiClient.post(produceSewingReworkUrl.create, params),
  getList: (params: PagedRequestQuery) => apiClient.post(produceSewingReworkUrl.list, params),
  search: (params: PagedRequestQuery) => apiClient.post(produceSewingReworkUrl.search, params),
  edit: (params: Partial<ProduceSewingRework>) =>
    apiClient.post(produceSewingReworkUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceSewingReworkUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSewingReworkUrl.invalidMasData, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSewingReworkUrl.delMasData, params),
  getDetail: (params: { id: string }) => apiClient.post(produceSewingReworkUrl.detail, params),
}

export const produceSewingSchedulingRequest: CommonRequest<
  ProduceSewingScheduling,
  ProduceSewingSchedulingRequestParams
> = {
  getByBarcode: (params: { barcode?: string; compId?: string; deptId?: string }) =>
    apiClient.post(produceSewingSchedulingUrl.getByBarcode, params),
  create: (params: ProduceSewingSchedulingRequestParams) =>
    apiClient.post(produceSewingSchedulingUrl.create, params),
  getList: (params: PagedRequestQuery) => apiClient.post(produceSewingSchedulingUrl.list, params),
  search: (params: PagedRequestQuery) => apiClient.post(produceSewingSchedulingUrl.search, params),
  edit: (params: ProduceSewingSchedulingRequestParams) =>
    apiClient.post(produceSewingSchedulingUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(produceSewingSchedulingUrl.detail, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceSewingSchedulingUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSewingSchedulingUrl.invalidMasData, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSewingSchedulingUrl.delMasData, params),
  getPrintData: (params: { idList: string[] }) =>
    apiClient.post(produceSewingSchedulingUrl.printData, params),
  callOrderWhenDtl: (params: PagedRequestQuery) =>
    apiClient.post(produceSewingSchedulingUrl.callOrderWhenDtl, params),
  rowSave: (params: Partial<ProduceSewingSchedulingDtl>) =>
    apiClient.post(produceSewingSchedulingUrl.rowSave, params),
  callOsInList: (params: PagedRequestQuery) =>
    apiClient.post(produceSewingSchedulingUrl.callOsInList, params),
}

export const produceSewingIssuingRequest: CommonRequest<
  ProduceSewingIssuing,
  ProduceSewingIssuingRequestParams
> = {
  // getByBarcode: (params: {
  //   barcode?: string
  //   compId?: string
  //   deptId?: string
  // }) => apiClient.post(produceSewingIssuingUrl.getByBarcode, params),
  create: (params: ProduceSewingIssuingRequestParams) =>
    apiClient.post(produceSewingIssuingUrl.create, params),
  getList: (params: PagedRequestQuery) => apiClient.post(produceSewingIssuingUrl.list, params),
  search: (params: PagedRequestQuery) => apiClient.post(produceSewingIssuingUrl.search, params),
  edit: (params: ProduceSewingIssuingRequestParams) =>
    apiClient.post(produceSewingIssuingUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(produceSewingIssuingUrl.detail, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceSewingIssuingUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSewingIssuingUrl.invalidMasData, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceSewingIssuingUrl.delMasData, params),
  callProduceTaskBills: (query: PagedRequestQuery) =>
    apiClient.post(produceSewingIssuingUrl.callProduceTaskBills, query),
  getProduceProcessFlow: (query: { prodOrderNo: string; itemId: string }) =>
    apiClient.post(produceSewingIssuingUrl.getProduceProcessFlow, query),
  callProduceSewingScheduling: (query: PagedRequestQuery) =>
    apiClient.post(produceSewingIssuingUrl.callProduceSewingScheduling, query),
  callScheduleProduction: (query: PagedRequestQuery) =>
    apiClient.post(produceSewingIssuingUrl.callScheduleProduction, query),
  getPrintData: (params: { idList: string[] }) =>
    apiClient.post(produceSewingIssuingUrl.printData, params),
  issueCard: (params: { id?: string; rfidId: string; prodOrderId: string }) =>
    apiClient.post(produceSewingIssuingUrl.issueCard, params),
  cancelCard: (params: { rfidId: string }) =>
    apiClient.post(produceSewingIssuingUrl.cancelCard, params),
  getRelatedProcess: (params: { prodOrderId: string; itemId: string }) =>
    apiClient.post(produceSewingIssuingUrl.getRelatedProcess, params),
  issueCardImplement: (params: { id?: string; rfidId: string; newRfidId: string }) =>
    apiClient.post(produceSewingIssuingUrl.issueCardImplement, params),
  leftDetail: (params: { prodOrderId: string; itemId: string }) =>
    apiClient.post(produceSewingIssuingUrl.leftDetail, params),
  getSewingSchedulingDetail: (params: { prodOrderId: string; itemId: string }) =>
    apiClient.post(produceSewingIssuingUrl.getSewingSchedulingDetail, params),
  sewingSelDetail: (params: { prodOrderId: string; itemId: string }) =>
    apiClient.post(produceSewingIssuingUrl.sewingSelDetail, params),
}

export const producePackagingCardIssuingRequest: CommonRequest<
  ProduceSewingScheduling,
  ProduceSewingSchedulingRequestParams
> = {
  getByBarcode: (params: { barcode?: string; compId?: string; deptId?: string }) =>
    apiClient.post(producePackagingCardIssuingUrl.getByBarcode, params),
  create: (params: ProduceSewingSchedulingRequestParams) =>
    apiClient.post(producePackagingCardIssuingUrl.create, params),
  getList: (params: PagedRequestQuery) =>
    apiClient.post(producePackagingCardIssuingUrl.list, params),
  search: (params: PagedRequestQuery) =>
    apiClient.post(producePackagingCardIssuingUrl.search, params),
  edit: (params: ProduceSewingSchedulingRequestParams) =>
    apiClient.post(producePackagingCardIssuingUrl.edit, params),
  getDetail: (params: { id: string }) =>
    apiClient.post(producePackagingCardIssuingUrl.detail, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(producePackagingCardIssuingUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(producePackagingCardIssuingUrl.invalidMasData, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(producePackagingCardIssuingUrl.delMasData, params),
  getPrintData: (params: { idList: string[] }) =>
    apiClient.post(producePackagingCardIssuingUrl.printData, params),
}

export const proofingWhiteBilletInspectionRequest: CommonRequest<
  ProduceWhiteBilletInspection,
  Partial<ProduceWhiteBilletInspection>
> = {
  getByBarcode: (params: {
    weavingBarcode: string
    compId?: string
    deptId?: string
    qltStdId?: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [property: string]: any
  }) => apiClient.post(proofingWhiteBilletInspectionUrl.getByBarcode, params),
  create: (params: Partial<ProduceWhiteBilletInspection>) =>
    apiClient.post(proofingWhiteBilletInspectionUrl.create, params),
  getList: (params: PagedRequestQuery) =>
    apiClient.post(proofingWhiteBilletInspectionUrl.list, params),
  search: (params: PagedRequestQuery) =>
    apiClient.post(proofingWhiteBilletInspectionUrl.search, params),
  edit: (params: Partial<ProduceWhiteBilletInspection>) =>
    apiClient.post(proofingWhiteBilletInspectionUrl.edit, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(proofingWhiteBilletInspectionUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(proofingWhiteBilletInspectionUrl.delMasData, params),
}

export const produceWhiteBilletInspectionRequest: CommonRequest<
  ProduceWhiteBilletInspection,
  Partial<ProduceWhiteBilletInspection>
> = {
  getByBarcode: (params: {
    weavingBarcode: string
    compId?: string
    deptId?: string
    qltStdId?: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [property: string]: any
  }) => apiClient.post(produceWhiteBilletInspectionUrl.getByBarcode, params),
  create: (params: Partial<ProduceWhiteBilletInspection>) =>
    apiClient.post(produceWhiteBilletInspectionUrl.create, params),
  getList: (params: PagedRequestQuery) =>
    apiClient.post(produceWhiteBilletInspectionUrl.list, params),
  search: (params: PagedRequestQuery) =>
    apiClient.post(produceWhiteBilletInspectionUrl.search, params),
  edit: (params: Partial<ProduceWhiteBilletInspection>) =>
    apiClient.post(produceWhiteBilletInspectionUrl.edit, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(produceWhiteBilletInspectionUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(produceWhiteBilletInspectionUrl.invalidMasData, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceWhiteBilletInspectionUrl.delMasData, params),
}

export const produceTurnoverRequest: CommonRequest<ProduceTurnover, Partial<ProduceTurnover>> = {
  getByBarcode: (params: {
    weavingBarcode: string
    compId?: string
    deptId?: string
    qltStdId?: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [property: string]: any
  }) => apiClient.post(produceTurnoverUrl.getByBarcode, params),
  create: (params: Partial<ProduceTurnover>) => apiClient.post(produceTurnoverUrl.create, params),
  getList: (params: PagedRequestQuery) => apiClient.post(produceTurnoverUrl.list, params),
  search: (params: PagedRequestQuery) => apiClient.post(produceTurnoverUrl.search, params),
  edit: (params: Partial<ProduceTurnover>) => apiClient.post(produceTurnoverUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceTurnoverUrl.audit, params),
  invalidMasData: (params: { idList: string[] }) =>
    apiClient.post(produceTurnoverUrl.invalidMasData, params),
  // auditGiveup: (params: {idList: string[]}) =>
  //   apiClient.post(produceTurnoverUrl.auditGiveup, params),
  sign: (params: { idList: string[] }) => apiClient.post(produceTurnoverUrl.sign, params),
  signReverse: (params: { idList: string[] }) =>
    apiClient.post(produceTurnoverUrl.signReverse, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceTurnoverUrl.delMasData, params),
}

export const produceWhiteBlankRequest: CommonRequest<
  ProduceWhiteBlank,
  Partial<ProduceWhiteBlank>
> = {
  getByBarcode: (params: {
    weavingBarcode: string
    compId?: string
    deptId?: string
    qltStdId?: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [property: string]: any
  }) => apiClient.post(produceWhiteBlankUrl.getByBarcode, params),
  create: (params: Partial<ProduceWhiteBlank>) =>
    apiClient.post(produceWhiteBlankUrl.create, params),
  getList: (params: PagedRequestQuery) => apiClient.post(produceWhiteBlankUrl.list, params),
  search: (params: PagedRequestQuery) => apiClient.post(produceWhiteBlankUrl.search, params),
  edit: (params: Partial<ProduceWhiteBlank>) => apiClient.post(produceWhiteBlankUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceWhiteBlankUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceWhiteBlankUrl.delMasData, params),
  getDetail: (params: { id: string }) => apiClient.post(produceWhiteBlankUrl.detail, params),
  invalid: (params: { masId: string }) => apiClient.post(produceWhiteBlankUrl.invalid, params),
}

export const proofingBackOutputRequest = {
  getByBarcode: (params: Partial<ProofingReportDtl>) =>
    apiClient.post(proofingBackOutputUrl.getByBarcode, params),
  save: (params: ProofingReportRequestParams) => apiClient.post(proofingBackOutputUrl.save, params),
  search: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingBackOutputUrl.search, params),
  edit: (params: ProofingReportRequestParams) => apiClient.post(proofingBackOutputUrl.edit, params),
  getBillConfig: (params: { menuId: string; loginUserId: string; loginEmpCode: string }) =>
    apiClient.post(proofingBackOutputUrl.getBillConfig, params),
  audit: (params: AuditRequestParams) => apiClient.post(proofingBackOutputUrl.audit, params),
  rowRemove: (params: { idList: string[] }) =>
    apiClient.post(proofingBackOutputUrl.rowRemove, params),
  recordList: (params: { id: string; menuId: string }) =>
    apiClient.post(proofingBackOutputUrl.recordList, params),
}

export const proofingFrontOutputSummaryRequest: BaseCommonRequest<
  WarehouseRdsSummary,
  Partial<WarehouseRdsSummary>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingFrontOutputUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingFrontOutputUrl.summary, query),
}

export const warehouseRdsSummaryRequest: BaseCommonRequest<
  WarehouseRdsSummary,
  Partial<WarehouseRdsSummary>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(warehouseRdsSummaryUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(warehouseRdsSummaryUrl.list, query),
}

export const proofingDyeOutRequest = {
  getByBarcode: (params: { barcode: string }) =>
    apiClient.post(proofingDyeOutReportUrl.getByBarcode, params),
  save: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingDyeOutReportUrl.save, params),
  search: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingDyeOutReportUrl.search, params),
  edit: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingDyeOutReportUrl.edit, params),
  getBillConfig: (params: { menuId: string }) =>
    apiClient.post(proofingDyeOutReportUrl.getBillConfig, params),
  audit: (params: AuditRequestParams) => apiClient.post(proofingDyeOutReportUrl.audit, params),
  rowRemove: (params: { idList: string[] }) =>
    apiClient.post(proofingDyeOutReportUrl.rowRemove, params),
}

export const produceYieldRequest: CommonRequest<ProduceYield, Partial<ProduceYield>> = {
  getByBarcode: (params: { barcode: string; procedureId: string }) =>
    apiClient.post(produceYieldUrl.getByBarcode, params),
  create: (params: Partial<ProduceYield>) => apiClient.post(produceYieldUrl.create, params),
  getList: (query: PagedRequestQuery) => apiClient.post(produceYieldUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(produceYieldUrl.detail, params),
  search: (query: PagedRequestQuery) => apiClient.post(produceYieldUrl.search, query),
  edit: (params: Partial<ProduceYield>) => apiClient.post(produceYieldUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceYieldUrl.audit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(produceYieldUrl.delMasData, params),
  invalid: (params: { id: string }) => apiClient.post(produceYieldUrl.invalid, params),
}

export const produceStampYieldRequest: CommonRequest<ProduceYield, Partial<ProduceYield>> = {
  getByBarcode: (params: { barcode: string }) =>
    apiClient.post(produceStampYieldUrl.getByBarcode, params),
  create: (params: Partial<ProduceYield>) => apiClient.post(produceStampYieldUrl.create, params),
  getList: (query: PagedRequestQuery) => apiClient.post(produceStampYieldUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(produceStampYieldUrl.detail, params),
  search: (query: PagedRequestQuery) => apiClient.post(produceStampYieldUrl.search, query),
  edit: (params: Partial<ProduceYield>) => apiClient.post(produceStampYieldUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceStampYieldUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceStampYieldUrl.delMasData, params),
  invalid: (params: { id: string }) => apiClient.post(produceStampYieldUrl.invalid, params),
}

export const proofingDyeInRequest = {
  getByBarcode: (params: { barcode: string }) =>
    apiClient.post(proofingDyeInReportUrl.getByBarcode, params),
  save: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingDyeInReportUrl.save, params),
  search: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingDyeInReportUrl.search, params),
  edit: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingDyeInReportUrl.edit, params),
  getBillConfig: (params: { menuId: string }) =>
    apiClient.post(proofingDyeInReportUrl.getBillConfig, params),
  audit: (params: AuditRequestParams) => apiClient.post(proofingDyeInReportUrl.audit, params),
  rowRemove: (params: { idList: string[] }) =>
    apiClient.post(proofingDyeInReportUrl.rowRemove, params),
}

export const proofingDyeCheckRequest = {
  getByBarcode: (params: { barcode: string }) =>
    apiClient.post(proofingDyeCheckReportUrl.getByBarcode, params),
  save: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingDyeCheckReportUrl.save, params),
  search: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingDyeCheckReportUrl.search, params),
  edit: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingDyeCheckReportUrl.edit, params),
  getBillConfig: (params: { menuId: string }) =>
    apiClient.post(proofingDyeCheckReportUrl.getBillConfig, params),
  audit: (params: AuditRequestParams) => apiClient.post(proofingDyeCheckReportUrl.audit, params),
  rowRemove: (params: { idList: string[] }) =>
    apiClient.post(proofingDyeCheckReportUrl.rowRemove, params),
}

export const proofingWhiteBilletRequest = {
  getByBarcode: (params: { barcode: string; barcodeObtainsDataMode: '0' | '1' }) =>
    apiClient.post(proofingWhiteBilletUrl.getByBarcode, params),
  save: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingWhiteBilletUrl.save, params),
  search: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingWhiteBilletUrl.search, params),
  edit: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingWhiteBilletUrl.edit, params),
  getBillConfig: (params: { menuId: string }) =>
    apiClient.post(proofingWhiteBilletUrl.getBillConfig, params),
  audit: (params: AuditRequestParams) => apiClient.post(proofingWhiteBilletUrl.audit, params),
  rowRemove: (params: { idList: string[] }) =>
    apiClient.post(proofingWhiteBilletUrl.rowRemove, params),
}

export const proofingLoomCheckRequest = {
  getByBarcode: (params: { barcode: string; barcodeObtainsDataMode: '0' | '1' }) =>
    apiClient.post(proofingLoomCheckUrl.getByBarcode, params),
  save: (params: ProofingReportRequestParams) => apiClient.post(proofingLoomCheckUrl.save, params),
  search: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingLoomCheckUrl.search, params),
  edit: (params: ProofingReportRequestParams) => apiClient.post(proofingLoomCheckUrl.edit, params),
  getBillConfig: (params: { menuId: string }) =>
    apiClient.post(proofingLoomCheckUrl.getBillConfig, params),
  audit: (params: AuditRequestParams) => apiClient.post(proofingLoomCheckUrl.audit, params),
  rowRemove: (params: { idList: string[] }) =>
    apiClient.post(proofingLoomCheckUrl.rowRemove, params),
}

export const proofingProgressRequest = {
  list: (params: ProofingProcessRequestParams) => apiClient.post(proofingProgressUrl.list, params),
  save: (params: ProofingProgressProcedureItem) => apiClient.post(proofingProgressUrl.save, params),
  delete: (params: { idList: string[] }) => apiClient.post(proofingProgressUrl.delete, params),
  settingList: (params: { menuId: string }) =>
    apiClient.post(proofingProgressUrl.settingList, params),
  progressDetail: (params: { id: string }) =>
    apiClient.post(proofingProgressUrl.progressDetail, params),
}

export const proofingPreSampleStatisticsRequest = {
  getList: (params: PagedRequestQuery) =>
    apiClient.post(proofingPreSampleStatisticsUrl.list, params),
  search: (params: PagedRequestQuery) =>
    apiClient.post(proofingPreSampleStatisticsUrl.search, params),
}

export const proofingSampleCountStatisticsRequest = {
  getList: (params: PagedRequestQuery) =>
    apiClient.post(proofingSampleCountStatisticsUrl.list, params),
  search: (params: PagedRequestQuery) =>
    apiClient.post(proofingSampleCountStatisticsUrl.search, params),
}

export const roomChartRequest: BaseCommonRequest<RoomInfo, Partial<RoomInfo>> = {
  getList: (params: PagedRequestQuery) => apiClient.post(roomInfoUrl.roomChart, params),
  search: (params: PagedRequestQuery) => apiClient.post(roomInfoUrl.roomChart, params),
}

export const organizationRequest: CommonRequest<BaseOrganization, BaseOrganizationRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(organizationUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(organizationUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(organizationUrl.detail, params),
  create: (params: BaseOrganizationRequestParams) => apiClient.post(organizationUrl.create, params),
  edit: (params: BaseOrganizationRequestParams) => apiClient.post(organizationUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(organizationUrl.updateStatus, params),
  scheduList: (query: PagedRequestQuery) => apiClient.post(organizationUrl.scheduList, query),
}

export const roomTypeRequest: CommonRequest<RoomType, Partial<RoomType>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(roomTypeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(roomTypeUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(roomTypeUrl.detail, params),
  create: (params: Partial<RoomType>) => apiClient.post(roomTypeUrl.create, params),
  edit: (params: Partial<RoomType>) => apiClient.post(roomTypeUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(roomTypeUrl.delete, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(roomTypeUrl.updateStatus, params),
}

export const roomInfoRequest: CommonRequest<RoomInfo, Partial<RoomInfo>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(roomInfoUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(roomInfoUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(roomInfoUrl.detail, params),
  getRoomChart: (params: { compId: string }) => apiClient.post(roomInfoUrl.roomChart, params),
  create: (params: Partial<RoomInfo>) => apiClient.post(roomInfoUrl.create, params),
  edit: (params: Partial<RoomInfo>) => apiClient.post(roomInfoUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(roomInfoUrl.updateStatus, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(roomInfoUrl.delete, params),
  getTemplate: () =>
    apiClient.post(roomInfoUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(roomInfoUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(roomInfoUrl.export, query, {
      responseType: 'blob',
    }),
}

export const roomFloorRequest: CommonRequest<RoomFloor, Partial<RoomFloor>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(roomFloorUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(roomFloorUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(roomFloorUrl.detail, params),
  create: (params: Partial<RoomFloor>) => apiClient.post(roomFloorUrl.create, params),
  edit: (params: Partial<RoomFloor>) => apiClient.post(roomFloorUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(roomFloorUrl.delete, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(roomFloorUrl.updateStatus, params),
  getTemplate: () =>
    apiClient.post(roomFloorUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(roomFloorUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(roomFloorUrl.export, query, {
      responseType: 'blob',
    }),
}

export const roomCheckInRequest: CommonRequest<RoomCheckIn, Partial<RoomCheckIn>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(roomCheckInUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(roomCheckInUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(roomCheckInUrl.detail, params),
  create: (params: Partial<RoomCheckIn>) => apiClient.post(roomCheckInUrl.create, params),
  edit: (params: Partial<RoomCheckIn>) => apiClient.post(roomCheckInUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(roomCheckInUrl.audit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(roomCheckInUrl.delete, params),
  getTemplate: () =>
    apiClient.post(roomCheckInUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(roomCheckInUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(roomCheckInUrl.export, query, {
      responseType: 'blob',
    }),
  // updateStatus: (params: { id: string; status: string }) =>
  //   apiClient.post(roomCheckInUrl.updateStatus, params),
}

export const roomCheckOutRequest: CommonRequest<RoomCheckOut, Partial<RoomCheckOut>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(roomCheckOutUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(roomCheckOutUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(roomCheckOutUrl.detail, params),
  create: (params: Partial<RoomCheckOut>) => apiClient.post(roomCheckOutUrl.create, params),
  edit: (params: Partial<RoomCheckOut>) => apiClient.post(roomCheckOutUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(roomCheckOutUrl.audit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(roomCheckOutUrl.delete, params),
}

export const roomExpenseRequest: CommonRequest<RoomExpense, Partial<RoomExpense>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(roomExpenseUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(roomExpenseUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(roomExpenseUrl.detail, params),
  create: (params: Partial<RoomExpense>) => apiClient.post(roomExpenseUrl.create, params),
  edit: (params: Partial<RoomExpense>) => apiClient.post(roomExpenseUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(roomExpenseUrl.audit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(roomExpenseUrl.delete, params),
}

export const roomSanitationRequest: CommonRequest<RoomSanitation, Partial<RoomSanitation>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(roomSanitationUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(roomSanitationUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(roomSanitationUrl.detail, params),
  create: (params: Partial<RoomSanitation>) => apiClient.post(roomSanitationUrl.create, params),
  edit: (params: Partial<RoomSanitation>) => apiClient.post(roomSanitationUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(roomSanitationUrl.audit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(roomSanitationUrl.delete, params),
}

export const employeeResignationRequest: CommonRequest<
  EmployeeResignation,
  Partial<EmployeeResignation>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(employeeResignationUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(employeeResignationUrl.list, query),
  getDetail: (params: { id: string }) => apiClient.post(employeeResignationUrl.detail, params),
  create: (params: Partial<EmployeeResignation>) =>
    apiClient.post(employeeResignationUrl.create, params),
  edit: (params: Partial<EmployeeResignation>) =>
    apiClient.post(employeeResignationUrl.edit, params),
  audit: (params: AuditRequestParams) => apiClient.post(employeeResignationUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(employeeResignationUrl.delete, params),
}

export const machineRegionRequest: CommonRequest<MachineRegion, Partial<MachineRegion>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(machineRegionUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(machineRegionUrl.list, query),
  // getDetail: (params: { id: string }) =>
  //   apiClient.post(machineRegionUrl.detail, params),
  create: (params: Partial<MachineRegion>) => apiClient.post(machineRegionUrl.create, params),
  edit: (params: Partial<MachineRegion>) => apiClient.post(machineRegionUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(machineRegionUrl.updateStatus, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(machineRegionUrl.delete, params),
}

export const assignedCenterRequest: CommonRequest<AssignedCenter, Partial<AssignedCenter>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(assignedCenterUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(assignedCenterUrl.list, query),
  // getDetail: (params: { id: string }) =>
  //   apiClient.post(assignedCenterUrl.detail, params),
  create: (params: Partial<AssignedCenter>) => apiClient.post(assignedCenterUrl.create, params),
  edit: (params: Partial<AssignedCenter>) => apiClient.post(assignedCenterUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(assignedCenterUrl.updateStatus, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(assignedCenterUrl.delete, params),
}

export const departmentRequest = {
  getList: (query: BaseDepartmentRequestQuery) => apiClient.post(departmentUrl.list, query),
  search: (query: BaseDepartmentRequestQuery) => apiClient.post(departmentUrl.list, query),
  create: (params: BaseDepartmentRequestParams) => apiClient.post(departmentUrl.create, params),
  edit: (params: BaseDepartmentRequestParams) => apiClient.post(departmentUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(departmentUrl.updateStatus, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(departmentUrl.delMasData, params),
}

export const purchaseWarehouseRequest: CommonRequest<
  PurchaseWarehouse,
  Partial<PurchaseWarehouse>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(purchaseWarehouseUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(purchaseWarehouseUrl.list, query),
  create: (params: Partial<PurchaseWarehouse>) =>
    apiClient.post(purchaseWarehouseUrl.create, params),
  edit: (params: Partial<PurchaseWarehouse>) => apiClient.post(purchaseWarehouseUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(purchaseWarehouseUrl.updateStatus, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(purchaseWarehouseUrl.delMasData, params),
}

export const systemPrintTempRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(systemPrintTempUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(systemPrintTempUrl.list, query),
  create: (params: SystemPrintTempRequestParams) =>
    apiClient.post(systemPrintTempUrl.create, params),
  edit: (params: SystemPrintTempRequestParams) => apiClient.post(systemPrintTempUrl.edit, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(systemPrintTempUrl.updateStatus, params),
  getDetail: (params: { id: string }) => apiClient.post(systemPrintTempUrl.detail, params),
  getTypes: () => apiClient.get(systemPrintTempUrl.type),
  getPrintTempSetting: (id: string) => apiClient.post(systemPrintTempUrl.printTempSetting, id),
}

export const systemHelpManualRequest: CommonRequest<SystemHelpManual, Partial<SystemHelpManual>> = {
  getList: (query: PagedRequestQuery) => apiClient.post(systemHelpManualUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(systemHelpManualUrl.list, query),
  create: (params: SystemPrintTempRequestParams) =>
    apiClient.post(systemHelpManualUrl.create, params),
  edit: (params: SystemPrintTempRequestParams) => apiClient.post(systemHelpManualUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(systemHelpManualUrl.detail, params),
  getByMenuId: (params: { menuId: string }) =>
    apiClient.post(systemHelpManualUrl.getByMenuId, params),
}

export const systemRoleRequest: CommonRequest<SystemRole, SystemRoleRequestParams> = {
  getList: (query: PagedRequestQuery) => apiClient.post(systemRoleUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(systemRoleUrl.list, query),
  create: (params: SystemRoleRequestParams) => apiClient.post(systemRoleUrl.create, params),
  edit: (params: SystemRoleRequestParams) => apiClient.post(systemRoleUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(systemRoleUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(systemRoleUrl.updateStatus, params),
  // setAuthorization: (params: SystemRoleAuthorizationRequestParams) =>
  //   apiClient.post(systemRoleUrl.authorization, params),
  getDetail: (params: { id: string }) => apiClient.post(systemRoleUrl.detail, params),
  getPrintTemplate: (params: { menuId: string }) =>
    apiClient.post(systemRoleUrl.getPrintTemplate, params),
}

export const authRequest = {
  login: (params: LoginRequestParams) => apiClient.post(authUrl.login, params),
  logout: () => apiClient.post(authUrl.logout),
  getUser: () => apiClient.post(authUrl.detail),
  refreshToken: (params: { token: string }) => apiClient.post(authUrl.refreshToken, params),
}

export const menuRequest = {
  getList: () => apiClient.post(systemMenuUrl.list),
  getListWithoutButtons: () => apiClient.post(systemMenuUrl.listWithOutButtons),
  create: (params: SystemMenuRequestParams) => apiClient.post(systemMenuUrl.create, params),
  edit: (params: SystemMenuRequestParams) => apiClient.post(systemMenuUrl.edit, params),
  delMasData: (params: { id: string }) => apiClient.post(systemMenuUrl.delMasData, params),
  sort: (params: { sort: string; id: string }) => apiClient.patch(systemMenuUrl.edit, params),
}

export const systemParameterRequest = {
  selectOne: (params: { menuId: string }) => apiClient.post(systemParameterUrl.selectOne, params),
  save: (params: SystemParameter) => apiClient.post(systemParameterUrl.save, params),
}

export const systemUserRequest: CommonRequest<SystemUser, SystemUserRequestParams> = {
  getList: (query: SystemUserPagedRequestQuery) => apiClient.post(userUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(userUrl.list, query),
  create: (params: SystemUserRequestParams) => apiClient.post(userUrl.create, params),
  edit: (params: SystemUserRequestParams) => apiClient.post(userUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(userUrl.detail, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(userUrl.delMasData, params),
  updateStatus: (params: { id: string; empId?: string; status: string }) =>
    apiClient.post(userUrl.updateStatus, params),
  resetPass: (params: { id: string }) => apiClient.post(userUrl.resetPass, params),
  getTemplate: () =>
    apiClient.post(userUrl.template, null, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      },
      responseType: 'blob',
    }),
  importData: (formData: FormData) =>
    apiClient.post(userUrl.import, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  exportData: (query: PagedRequestQuery) =>
    apiClient.post(userUrl.export, query, {
      responseType: 'blob',
    }),
}

export const orderSaleRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(orderSaleUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(orderSaleUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(orderSaleUrl.detail, params),
  create: (params: OrderMainRequestParams) => apiClient.post(orderSaleUrl.mainSave, params),
  edit: (params: OrderSaveRequestParams) => apiClient.post(orderSaleUrl.save, params),
  delSlave: (params: { masId: string; idList: string[] }) =>
    apiClient.post(orderSaleUrl.delSlave, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(orderSaleUrl.delMas, params),
  audit: (params: AuditRequestParams) => apiClient.post(orderSaleUrl.audit, params),
  itemDetail: (params: MaterialItemRequestParams) =>
    apiClient.post(orderSaleUrl.itemDetail, params),
  setNullify: (params: { idList: string[] }) => apiClient.post(orderSaleUrl.setNullify, params),
  getSubsidiaryPrintData: (params: { id: string }) =>
    apiClient.post(orderSaleUrl.getSubsidiaryPrintData, params),
  getPrintDataOfBigCargoAndSample: (params: { id: string }) =>
    apiClient.post(orderSaleUrl.getPrintDataOfBigCargoAndSample, params),
  queryOrderList: (params: { menuId: string; orderNo?: string; itemCode?: string }) =>
    apiClient.post(orderSaleUrl.queryOrderList, params),
  queryProofingApplyList: (params: { menuId: string; billNo?: string; sampGoodsNo?: string }) =>
    apiClient.post(orderSaleUrl.queryProofingApplyList, params),
  getCurrDate: () => apiClient.get(orderSaleUrl.getCurrDate),
  recordList: (params: { id: string; menuId: string }) =>
    apiClient.post(orderSaleUrl.recordList, params),
  bomDetail: (params: { itemId: string; masId: string }) =>
    apiClient.post(orderSaleUrl.bomDetail, params),
  genWeavingRatio: (params: ProduceOrderBom) =>
    apiClient.post(orderSaleUrl.genWeavingRatio, params),
  getDtlDetailWithBomByItem: (params: { itemId: string; masId: string }) =>
    apiClient.post(orderSaleUrl.getDtlDetailWithBomByItem, params),
  findMftWeavingratios: (params: { itemId: string; masId: string }) =>
    apiClient.post(orderSaleUrl.findMftWeavingratios, params),
  findMftWeavingratiosDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(orderSaleUrl.findMftWeavingratiosDetail, params),
  genMft: (params: { masId: string; itemId: string; dtlList: MuftPrgSizeCrossData[] }) =>
    apiClient.post(orderSaleUrl.genMft, params),
  selectMftDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(orderSaleUrl.selectMftDetail, params),
  selectMftListSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(orderSaleUrl.selectMftListSizeCrossDetail, params),
  delMutf: (params: { masId: string; idList: string[] }) =>
    apiClient.post(orderSaleUrl.delMutf, params),
  mftingFindWeavingratios: (params: { itemId: string; masId: string }) =>
    apiClient.post(orderSaleUrl.mftingFindWeavingratios, params),
  mftingGenMft: (params: { masId: string; itemId: string; dtlList: MuftPrgSizeCrossData[] }) =>
    apiClient.post(orderSaleUrl.mftingGenMft, params),
  mftingDelMutf: (params: { masId: string; idList: string[] }) =>
    apiClient.post(orderSaleUrl.mftingDelMutf, params),
  mftingSelectListSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(orderSaleUrl.mftingSelectListSizeCrossDetail, params),
  mftingFindWeavingratiosDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(orderSaleUrl.mftingFindWeavingratiosDetail, params),
  mftingSelectDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(orderSaleUrl.mftingSelectDetail, params),
  muftingPrgCopy: (params: RowData) => apiClient.post(orderSaleUrl.muftingPrgCopy, params),
  selectLogoutWeight: (params: { itemId: string; masId: string }) =>
    apiClient.post(orderSaleUrl.selectLogoutWeight, params),
  selectNeedMateSizeCrossDetail: (params: MuftPrgSizeCrossData) =>
    apiClient.post(orderSaleUrl.selectNeedMateSizeCrossDetail, params),
  materialDosageGenData: (params: {
    masId: string
    itemId: string
    sizeCrossData: MuftPrgSizeCrossData[]
    sizeCrossMap: KeyValuePair
  }) => apiClient.post(orderSaleUrl.materialDosageGenData, params),
  materialDosageSelectSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(orderSaleUrl.materialDosageSelectSizeCrossDetail, params),
  selectSizeListByMasIdItem: (params: { masId: string; itemId: string }) =>
    apiClient.post(orderSaleUrl.selectSizeListByMasIdItem, params),
  selectColorListByMasIdItem: (params: { masId: string; itemId: string }) =>
    apiClient.post(orderSaleUrl.selectColorListByMasIdItem, params),
  excipientGenData: (params: ProducePackagingOrExcipient) =>
    apiClient.post(orderSaleUrl.excipientGenData, params),
  excipientBomSelectSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(orderSaleUrl.excipientBomSelectSizeCrossDetail, params),
  packagingGenData: (params: ProducePackagingOrExcipient) =>
    apiClient.post(orderSaleUrl.packagingGenData, params),
  packagingBomSelectSizeCrossDetail: (params: { masId: string; itemId: string }) =>
    apiClient.post(orderSaleUrl.packagingBomSelectSizeCrossDetail, params),
  weavingRatioRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(orderSaleUrl.weavingRatioRemove, params),
  materialsUsageRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(orderSaleUrl.materialsUsageRemove, params),
  excipientRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(orderSaleUrl.excipientRemove, params),
  packagingRemove: (params: { masId: string; idList: string[] }) =>
    apiClient.post(orderSaleUrl.packagingRemove, params),
  selectSalePartsDye: (params: {
    masId: string
    menuId: string
    id: string
    seqCrossNumber: number
    itemId: string
    dtlColorId: string
    dtlColorName: string
    fontId: string
    fontName: string
    dyeingProcessId: string
    dyeingProcessName: string
  }) => apiClient.post(orderSaleUrl.selectSalePartsDye, params),
  genCopySaleOrder: (params: OrderMainRequestParams) =>
    apiClient.post(orderSaleUrl.genCopySaleOrder, params),
  copyCompMas: (params: PagedRequestQuery) => apiClient.post(orderSaleUrl.copyCompMas, params),
  copyCompDtl: (params: { masId: string; itemId: string; docType: '0' | '1' }) =>
    apiClient.post(orderSaleUrl.copyCompDtl, params),
  copyComment: (params: { itemId: string; id: string }) =>
    apiClient.post(orderSaleUrl.copyComment, params),
  selectSaleParts: (params: { id: string; itemId: string }) =>
    apiClient.post(orderSaleUrl.selectSaleParts, params),
  selectSaleOrderItemIfo: (params: { id: string }) =>
    apiClient.post(orderSaleUrl.selectSaleOrderItemIfo, params),
  removeItem: (params: { itemId: string; masId: string }) =>
    apiClient.post(orderSaleUrl.removeItem, params),
  bomList: (query: PagedRequestQuery) => apiClient.post(orderSaleUrl.bomList, query),
  saleOrderProcessList: (query: PagedRequestQuery) =>
    apiClient.post(orderSaleUrl.saleOrderProcessList, query),
  genCopyMaterailBom: (params: { id: string; itemId: string; oldId: string; sitemId: string }) =>
    apiClient.post(orderSaleUrl.genCopyMaterailBom, params),
}

export const warehouseStockInitialRequest: CommonRequest<
  WarehouseStockInitial,
  WarehouseStockInitialRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(warehouseStockInitialUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(warehouseStockInitialUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(warehouseStockInitialUrl.detail, params),
  create: (params: WarehouseStockInitialRequestParams) =>
    apiClient.post(warehouseStockInitialUrl.create, params),
  edit: (params: WarehouseStockInitialRequestParams) =>
    apiClient.post(warehouseStockInitialUrl.edit, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(warehouseStockInitialUrl.delSlaveData, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(warehouseStockInitialUrl.delMasData, params),
  audit: (params: AuditRequestParams) => apiClient.post(warehouseStockInitialUrl.audit, params),
  invalid: (params: { masId: string }) => apiClient.post(warehouseStockInitialUrl.invalid, params),
}

export const orderPaymentRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(orderPaymentUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(orderPaymentUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(orderPaymentUrl.detail, params),
  create: (params: OrderPaymentRequestParams) => apiClient.post(orderPaymentUrl.create, params),
  edit: (params: OrderPaymentRequestParams) => apiClient.post(orderPaymentUrl.edit, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(orderPaymentUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(orderPaymentUrl.updateStatus, params),
  checkCodeUnique: (params: { code: string }) =>
    apiClient.post(orderPaymentUrl.checkCodeUnique, params),
  checkNameUnique: (params: { name: string }) =>
    apiClient.post(orderPaymentUrl.checkNameUnique, params),
}

export const orderTypeRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(orderTypeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(orderTypeUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(orderTypeUrl.detail, params),
  create: (params: OrderPaymentRequestParams) => apiClient.post(orderTypeUrl.create, params),
  edit: (params: OrderPaymentRequestParams) => apiClient.post(orderTypeUrl.create, params),
  delMasData: (params: { idList: string[] }) => apiClient.post(orderTypeUrl.delMasData, params),
  updateStatus: (params: { id: string; status: string }) =>
    apiClient.post(orderTypeUrl.updateStatus, params),
  checkCodeUnique: (params: { code: string }) =>
    apiClient.post(orderTypeUrl.checkCodeUnique, params),
  checkNameUnique: (params: { name: string }) =>
    apiClient.post(orderTypeUrl.checkNameUnique, params),
}

export const produceScheduleReceiveMaterialRequest: CommonRequest<
  ScheduleReceiveMaterial,
  ScheduleReceiveMaterialRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(produceScheduleReceiveMaterialUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceScheduleReceiveMaterialUrl.search, query),
  getDetail: (params: { id: string }) =>
    apiClient.post(produceScheduleReceiveMaterialUrl.detail, params),
  create: (params: ScheduleReceiveMaterialRequestParams) =>
    apiClient.post(produceScheduleReceiveMaterialUrl.create, params),
  edit: (params: ScheduleReceiveMaterialRequestParams) =>
    apiClient.post(produceScheduleReceiveMaterialUrl.create, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceScheduleReceiveMaterialUrl.delMasData, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(produceScheduleReceiveMaterialUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(produceScheduleReceiveMaterialUrl.audit, params),
}

export const produceScheduleMaterialRequireConfirmRequest: CommonRequest<
  ScheduleReceiveMaterial,
  ScheduleReceiveMaterialRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(produceScheduleMaterialRequireConfirmUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(produceScheduleMaterialRequireConfirmUrl.search, query),
  getDetail: (params: { id: string }) =>
    apiClient.post(produceScheduleMaterialRequireConfirmUrl.detail, params),
  create: (params: ScheduleReceiveMaterialRequestParams) =>
    apiClient.post(produceScheduleMaterialRequireConfirmUrl.create, params),
  edit: (params: ScheduleReceiveMaterialRequestParams) =>
    apiClient.post(produceScheduleMaterialRequireConfirmUrl.create, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceScheduleMaterialRequireConfirmUrl.delMasData, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(produceScheduleMaterialRequireConfirmUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(produceScheduleMaterialRequireConfirmUrl.audit, params),
  delSlaveData: (params: { masId: string; idList: string[] }) =>
    apiClient.post(produceScheduleMaterialRequireConfirmUrl.delMasData, params),
}

export const qualityIqcInBoundInspectionRequest: CommonRequest<
  QualityIqcInBoundInspection,
  QualityIqcInBoundInspectionRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(qualityIqcInBoundInspectionUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(qualityIqcInBoundInspectionUrl.search, query),
  getDetail: (params: { id: string }) =>
    apiClient.post(qualityIqcInBoundInspectionUrl.detail, params),
  create: (params: QualityIqcInBoundInspectionRequestParams) =>
    apiClient.post(qualityIqcInBoundInspectionUrl.create, params),
  edit: (params: QualityIqcInBoundInspectionRequestParams) =>
    apiClient.post(qualityIqcInBoundInspectionUrl.create, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(qualityIqcInBoundInspectionUrl.delMasData, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(qualityIqcInBoundInspectionUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(qualityIqcInBoundInspectionUrl.audit, params),
}

export const qualityOqcOutBoundInspectionRequest: CommonRequest<
  QualityOqcOutBoundInspection,
  QualityOqcOutBoundInspectionRequestParams
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(qualityOqcOutBoundInspectionUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(qualityOqcOutBoundInspectionUrl.search, query),
  getDetail: (params: { id: string }) =>
    apiClient.post(qualityOqcOutBoundInspectionUrl.detail, params),
  create: (params: QualityOqcOutBoundInspectionRequestParams) =>
    apiClient.post(qualityOqcOutBoundInspectionUrl.create, params),
  edit: (params: QualityOqcOutBoundInspectionRequestParams) =>
    apiClient.post(qualityOqcOutBoundInspectionUrl.create, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(qualityOqcOutBoundInspectionUrl.delMasData, params),
  invalid: (params: { masId: string }) =>
    apiClient.post(qualityOqcOutBoundInspectionUrl.invalid, params),
  audit: (params: AuditRequestParams) =>
    apiClient.post(qualityOqcOutBoundInspectionUrl.audit, params),
}

export const produceScheduleDyeRequest: CommonRequest<
  ProduceScheduleDye,
  ProduceScheduleDyeRequestParams
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceScheduleDyeUrl.list, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceScheduleDyeUrl.search, query),
  getDetail: (params: { id: string }) => apiClient.post(produceScheduleDyeUrl.detail, params),
  create: (params: ProduceScheduleDyeRequestParams) =>
    apiClient.post(produceScheduleDyeUrl.create, params),
  edit: (params: ProduceScheduleDyeRequestParams) =>
    apiClient.post(produceScheduleDyeUrl.create, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceScheduleDyeUrl.delMasData, params),
  invalid: (params: { masId: string }) => apiClient.post(produceScheduleDyeUrl.invalid, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceScheduleDyeUrl.audit, params),
}

export const systemLoggingRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(systemLoggingUrl.list, query),
}

export const systemLoginLogRequest = {
  getList: (query: PagedRequestQuery) => apiClient.post(systemLoginLogUrl.list, query),
}

export const billConfigRequest = {
  create: (query: TableSettingRequestParams) => apiClient.post(billConfigUrl.save, query),
  edit: (query: TableSettingRequestParams) => apiClient.post(billConfigUrl.save, query),
  getDetail: (query: { menuId: string; flag: string }) =>
    apiClient.post(billConfigUrl.detail, query),
}

export const warehouseInboundComprehensiveSummaryRequest: BaseCommonRequest<
  WarehouseInBoundComprehensiveSummary,
  Partial<WarehouseInBoundComprehensiveSummary>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseInboundComprehensiveSummaryUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseInboundComprehensiveSummaryUrl.search, query),
}

export const produceYieldSummaryRequest: BaseCommonRequest<
  ProduceYieldSummary,
  Partial<ProduceYieldSummary>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(produceYieldUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(produceYieldUrl.summary, query),
}

export const proofingYieldSummaryRequest: BaseCommonRequest<
  ProofingYieldSummary,
  Partial<ProofingYieldSummary>
> = {
  getList: (query: PagedRequestQuery) => apiClient.post(proofingYieldUrl.summary, query),
  search: (query: PagedRequestQuery) => apiClient.post(proofingYieldUrl.summary, query),
}

export const saleOrderForQualityInspectionRequest: BaseCommonRequest<
  SaleOrderForQualityInspection,
  Partial<SaleOrderForQualityInspection>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(saleOrderForQualityInspectionUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(saleOrderForQualityInspectionUrl.search, query),
}

export const purchaseOrderForQualityInspectionRequest: BaseCommonRequest<
  PurchaseOrderForQualityInspection,
  Partial<PurchaseOrderForQualityInspection>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(purchaseOrderForQualityInspectionUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(purchaseOrderForQualityInspectionUrl.search, query),
}

export const warehouseOutboundComprehensiveSummaryRequest: BaseCommonRequest<
  WarehouseOutBoundComprehensiveSummary,
  Partial<WarehouseOutBoundComprehensiveSummary>
> = {
  getList: (query: PagedRequestQuery) =>
    apiClient.post(warehouseOutboundComprehensiveSummaryUrl.list, query),
  search: (query: PagedRequestQuery) =>
    apiClient.post(warehouseOutboundComprehensiveSummaryUrl.search, query),
}

export const produceStampIssueCardRequest: CommonRequest<
  ProduceStampIssueCard,
  ProduceStampIssueCardRequestParams
> = {
  prodTaskList: (params: Partial<PagedRequestQuery>) =>
    apiClient.post(produceStampIssueCardUrl.prodTaskList, params),
  create: (params: ProduceStampIssueCardRequestParams) =>
    apiClient.post(produceStampIssueCardUrl.create, params),
  getList: (params: PagedRequestQuery) => apiClient.post(produceStampIssueCardUrl.list, params),
  search: (params: PagedRequestQuery) => apiClient.post(produceStampIssueCardUrl.search, params),
  edit: (params: ProduceStampIssueCardRequestParams) =>
    apiClient.post(produceStampIssueCardUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(produceStampIssueCardUrl.detail, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceStampIssueCardUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceStampIssueCardUrl.delMasData, params),
  getPrintData: (params: { idList: string[] }) =>
    apiClient.post(produceStampIssueCardUrl.printData, params),
  issueCard: (params: { id?: string; rfidId: string; prodOrderId: string }) =>
    apiClient.post(produceStampIssueCardUrl.issueCard, params),
}

export const produceWeavingIssueCardRequest: CommonRequest<
  ProduceWeavingIssueCard,
  ProduceWeavingIssueCardRequestParams
> = {
  schedulingProductionList: (params: Partial<PagedRequestQuery>) =>
    apiClient.post(produceWeavingIssueCardUrl.schedulingProductionList, params),
  weavingTaskList: (params: Partial<PagedRequestQuery>) =>
    apiClient.post(produceWeavingIssueCardUrl.weavingTaskList, params),
  create: (params: ProduceStampIssueCardRequestParams) =>
    apiClient.post(produceWeavingIssueCardUrl.create, params),
  getList: (params: PagedRequestQuery) => apiClient.post(produceWeavingIssueCardUrl.list, params),
  search: (params: PagedRequestQuery) => apiClient.post(produceWeavingIssueCardUrl.search, params),
  edit: (params: ProduceStampIssueCardRequestParams) =>
    apiClient.post(produceWeavingIssueCardUrl.edit, params),
  getDetail: (params: { id: string }) => apiClient.post(produceWeavingIssueCardUrl.detail, params),
  getByBarcode: (params: { weavingBarcode: string }) =>
    apiClient.post(produceWeavingIssueCardUrl.getByBarcode, params),
  audit: (params: AuditRequestParams) => apiClient.post(produceWeavingIssueCardUrl.audit, params),
  delMasData: (params: { idList: string[] }) =>
    apiClient.post(produceWeavingIssueCardUrl.delMasData, params),
  getPrintData: (params: { idList: string[] }) =>
    apiClient.post(produceWeavingIssueCardUrl.printData, params),
  issueCard: (params: { id?: string; rfidId: string; prodOrderId: string }) =>
    apiClient.post(produceWeavingIssueCardUrl.issueCard, params),
}

export const sysGlobalSettingRequest = {
  create: (params: ProduceStampIssueCardRequestParams) =>
    apiClient.post(sysGlobalSettingUrl.create, params),
  getList: (params: PagedRequestQuery) => apiClient.post(sysGlobalSettingUrl.list, params),
  search: (params: PagedRequestQuery) => apiClient.post(sysGlobalSettingUrl.list, params),
  edit: (params: ProduceStampIssueCardRequestParams) =>
    apiClient.post(sysGlobalSettingUrl.edit, params),
}

/**
 * 系统当前日期请求
 */
export const systemGetCurrentDateRequest = () =>
  apiClient.get<InfoResponse<string>>(systemCurrentDateUrl.get)

export const proofingFrontOutputRequest = {
  getByBarcode: (params: Partial<ProofingReportDtl>) =>
    apiClient.post(proofingFrontOutputUrl.getByBarcode, params),
  save: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingFrontOutputUrl.save, params),
  search: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingFrontOutputUrl.search, params),
  getList: (params: ProofingReportRequestParams) =>
    apiClient.post(proofingFrontOutputUrl.list, params),
  // edit: (params: ProofingReportRequestParams) =>
  //   apiClient.post(proofingFrontOutputUrl.edit, params),
  // audit: (params: AuditRequestParams) =>
  //   apiClient.post(proofingFrontOutputUrl.audit, params),
  // rowRemove: (params: { idList: string[] }) =>
  //   apiClient.post(proofingFrontOutputUrl.rowRemove, params),
  // recordList: (params: { id: string; menuId: string }) =>
  //   apiClient.post(proofingFrontOutputUrl.recordList, params),
  getBillConfig: (params: { menuId: string }) =>
    apiClient.post(proofingFrontOutputUrl.getBillConfig, params),
}
