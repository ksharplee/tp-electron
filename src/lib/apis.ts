export const organizationUrl = {
  list: '/company/list',
  search: '/company/list',
  detail: '/company/detail',
  create: '/company/add',
  edit: '/company/edit',
  updateStatus: '/company/update-state',
  scheduList: '/company/scheduList',
}

export const purchaseWarehouseUrl = {
  list: '/purchWh/list',
  search: '/purchWh/list',
  detail: '/purchWh/detail',
  create: '/purchWh/edit',
  edit: '/purchWh/edit',
  delMasData: '/purchWh/remove',
  updateStatus: '/purchWh/updateStatus',
}

export const departmentUrl = {
  list: '/dept/list',
  search: '/dept/list',
  create: '/dept/add',
  edit: '/dept/edit',
  updateStatus: '/dept/update-state',
  delMasData: '/dept/remove',
}

export const weavingTypePriceUrl = {
  list: '/weavingType/list',
  search: '/weavingType/list',
  create: '/weavingType/edit',
  edit: '/weavingType/edit',
  detail: '/weavingType/detail',
  updateStatus: '/weavingType/updateStatus',
  delMasData: '/weavingType/remove',
  template: '/weavingType/importWeavingTypeTemplate',
  import: '/weavingType/importWeavingTypeData',
}

export const saleOrderForQualityInspectionUrl = {
  list: '/oqcOutCheck/saleList',
  search: '/oqcOutCheck/saleList',
}

export const purchaseOrderForQualityInspectionUrl = {
  list: '/iqcCheck/materialOrderList',
  search: '/iqcCheck/materialOrderList',
}

export const authUrl = {
  login: '/login',
  logout: '/log-out',
  detail: '/user-info',
  refreshToken: '/refreshToken',
}

export const systemRoleUrl = {
  list: '/role/list',
  search: '/role/list',
  create: '/role/save',
  edit: '/role/save',
  delMasData: '/role/remove',
  updateStatus: '/role/update-status',
  // authorization: '/role/fp-menu',
  detail: '/role/detail',
  getPrintTemplate: '/print-temp/getTempByMenuId',
}

export const workOrderUrl = {
  list: '/workOrder/list',
  search: '/workOrder/list',
  create: '/workOrder/save',
  edit: '/workOrder/save',
  detail: '/workOrder/detail',
  delete: '/workOrder/remove',
  feedback: '/workOrder/feedback',
}

export const systemPrintTempUrl = {
  list: '/print-temp/list',
  create: '/print-temp/edit',
  edit: '/print-temp/edit',
  updateStatus: '/print-temp/update-state',
  detail: '/print-temp/detail',
  type: '/base/print-type',
  printTempSetting: '/printSetting/printTempSetting',
}

export const systemMenuUrl = {
  list: '/menu/list',
  listWithOutButtons: '/menu/cd-list',
  create: '/menu/add',
  edit: '/menu/edit',
  delMasData: '/menu/del',
}

export const systemParameterUrl = {
  selectOne: '/billConfig/system_selectOne',
  save: '/billConfig/system_save',
}

export const userUrl = {
  list: '/user/list',
  create: '/user/save',
  edit: '/user/save',
  detail: '/user/detail',
  delMasData: '/user/remove',
  updateStatus: '/user/update-status',
  resetPass: '/user/re-pass',
  import: '/user/importUserData',
  export: '/user/userExport',
  template: '/user/importUser',
}

export const classUrl = {
  list: '/classes/list',
  search: '/classes/list',
  create: '/classes/edit',
  edit: '/classes/edit',
  detail: '/classes/detail',
  updateStatus: '/classes/update-state',
}

export const proofingNodeUrl = {
  list: '/samp-node/list',
  search: '/samp-node/list',
  create: '/samp-node/edit',
  edit: '/samp-node/edit',
  detail: '/samp-node/detail',
  updateStatus: '/samp-node/update-state',
}

export const proofingWeavingReportUrl = {
  getByBarcode: '/proofWvingYield/weavingMachineScheduleList',
  search: '/proofWvingYield/list',
  list: '/proofWvingYield/list',
  create: '/proofWvingYield/save',
  edit: '/proofWvingYield/save',
  audit: '/proofWvingYield/batchAudit',
  invalidMasData: '/proofWvingYield/canceled',
  delMasData: '/proofWvingYield/remove',
  summary: '/proofWvingYield/pageWeavingYieIdSummary',
}

export const proofingBackOutputUrl = {
  getByBarcode: '/prodYieldScan/sewing-getBarcodeInfo',
  save: '/prodYieldScan/sewing-submit',
  search: '/prodYieldScan/sewing-pageList',
  edit: '/prodYieldScan/sewing-edit',
  getBillConfig: '/prodYieldScan/sewing-config',
  audit: '/prodYieldScan/sewing-audit',
  rowRemove: '/prodYieldScan/sewing-del',
  recordList: '/prodYieldScan/sewing-approvalRecord',
  summary: '/prodYield/pageProdYieldSummary',
}

export const outsourceCheckSheetUrl = {
  getByBarcode: '/chkSheet/chkSheetAreaData',
  // getByBarcode: '/chkSheet/osInScan',
  list: '/chkSheet/list',
  search: '/chkSheet/list',
  create: '/chkSheet/edit',
  edit: '/chkSheet/edit',
  audit: '/chkSheet/examine',
  invalidMasData: '/chkSheet/canceled',
  detail: '/chkSheet/detail',
  delMasData: '/chkSheet/batchDelate',
  getSizeList: '/chkSheet/componentsList',
}

export const produceSewingSheetUrl = {
  // getByBarcode: '/sewingSheet/scanIssueCard',
  getByBarcode: '/yieldNew/yieldAearData',
  list: '/sewingSheet/list',
  search: '/sewingSheet/list',
  create: '/sewingSheet/edit',
  edit: '/sewingSheet/edit',
  audit: '/sewingSheet/examine',
  invalidMasData: '/sewingSheet/canceled',
  detail: '/sewingSheet/detail',
  delMasData: '/sewingSheet/batchDelate',
  getSizeList: '/sewingSheet/getSize',
}

export const produceSewingReworkUrl = {
  list: '/sewingRework/list',
  search: '/sewingRework/list',
  create: '/sewingRework/edit',
  edit: '/sewingRework/edit',
  audit: '/sewingRework/examine',
  invalidMasData: '/sewingRework/canceled',
  detail: '/sewingRework/detail',
  delMasData: '/sewingRework/batchDelate',
  summary: '/sewingRework/report',
}

export const purchaseOrderModifyUrl = {
  list: '/materialOrderModify/list',
  search: '/materialOrderModify/list',
  create: '/materialOrderModify/edit',
  edit: '/materialOrderModify/edit',
  audit: '/materialOrderModify/examine',
  invalidMasData: '/materialOrderModify/canceled',
  detail: '/materialOrderModify/detail',
  delMasData: '/materialOrderModify/remove',
  summary: '/materialOrderModify/materialOrderModifySummary',
}

export const outsourceCheckReworkUrl = {
  list: '/defective/list',
  search: '/defective/list',
  create: '/defective/edit',
  edit: '/defective/edit',
  audit: '/defective/examine',
  invalidMasData: '/defective/canceled',
  detail: '/defective/detail',
  delMasData: '/defective/batchDelate',
  summary: '/chkRework/report',
}

export const produceYieldUrl = {
  list: '/yieldNew/list',
  search: '/yieldNew/list',
  create: '/yieldNew/edit',
  edit: '/yieldNew/edit',
  audit: '/yieldNew/examine',
  invalid: '/yieldNew/nullify',
  detail: '/yieldNew/detail',
  delMasData: '/yieldNew/batchDelate',
  getByBarcode: '/yieldNew/scanIssueCard',
  summary: '/yieldNew/prodYieldSummary',
}

export const produceStampYieldUrl = {
  list: '/yieldNew/list',
  search: '/yieldNew/list',
  create: '/yieldNew/edit',
  edit: '/yieldNew/edit',
  audit: '/yieldNew/examine',
  invalid: '/yieldNew/nullify',
  detail: '/yieldNew/detail',
  delMasData: '/yieldNew/batchDelate',
  getByBarcode: '/yieldNew/scanIssueCard',
  // summary: '/yieldNew/prodYieldSummary',
}

export const qualityInspectionTemplateUrl = {
  list: '/inspectionTemp/list',
  search: '/inspectionTemp/list',
  create: '/inspectionTemp/edit',
  edit: '/inspectionTemp/edit',
  audit: '/inspectionTemp/examine',
  invalid: '/inspectionTemp/canceled',
  detail: '/inspectionTemp/detail',
  delMasData: '/inspectionTemp/remove',
}

export const qualityIqcInBoundInspectionUrl = {
  list: '/iqcCheck/list',
  search: '/iqcCheck/list',
  create: '/iqcCheck/edit',
  edit: '/iqcCheck/edit',
  audit: '/iqcCheck/examine',
  invalid: '/iqcCheck/canceled',
  detail: '/iqcCheck/detail',
  delMasData: '/iqcCheck/remove',
}

export const qualityOqcOutBoundInspectionUrl = {
  list: '/oqcOutCheck/list',
  search: '/oqcOutCheck/list',
  create: '/oqcOutCheck/edit',
  edit: '/oqcOutCheck/edit',
  audit: '/oqcOutCheck/examine',
  invalid: '/oqcOutCheck/canceled',
  detail: '/oqcOutCheck/detail',
  delMasData: '/oqcOutCheck/remove',
}

export const produceWeavingDeliveryUrl = {
  getByBarcode: '/weavingYield/weavingMachineScheduleList',
  search: '/weavingYield/list',
  list: '/weavingYield/list',
  create: '/weavingYield/save',
  edit: '/weavingYield/save',
  audit: '/weavingYield/batchAudit',
  invalidMasData: '/weavingYield/canceled',
  delMasData: '/weavingYield/remove',
  summary: '/weavingYield/pageWeavingYieIdSummary',
  dailySummary: '/weavingYield/weavingDailyReport',
}

export const produceWeavingPatrolUrl = {
  getByBarcode: '/weavingPatrol/machineScheduleList',
  search: '/weavingPatrol/list',
  list: '/weavingPatrol/list',
  create: '/weavingPatrol/edit',
  edit: '/weavingPatrol/edit',
  detail: '/weavingPatrol/detail',
  audit: '/weavingPatrol/examine',
  delMasData: '/weavingPatrol/remove',
  invalid: '/weavingPatrol/canceled',
  // summary: '/weavingPatrol/pageWeavingYieIdSummary',
}

export const produceSewingSchedulingUrl = {
  getByBarcode: '/sewingScheduling/osInScan',
  search: '/sewingScheduling/list',
  list: '/sewingScheduling/list',
  create: '/sewingScheduling/edit',
  edit: '/sewingScheduling/edit',
  detail: '/sewingScheduling/detail',
  audit: '/sewingScheduling/batchExamine',
  invalidMasData: '/sewingScheduling/canceled',
  delMasData: '/sewingScheduling/batchDelate',
  printData: '/sewingScheduling/printDressBarcode',
  getProduceTask: '/sewingScheduling/moveOrder',
  callOrderWhenDtl: '/sewingScheduling/callOrderWhenDtl',
  rowSave: '/sewingScheduling/rowSave',
  callOsInList: '/sewingScheduling/callOsInList',
}

export const produceSewingIssuingUrl = {
  // getByBarcode: '/sewingScheduling/osInScan',
  search: '/saleOrder/newList',
  list: '/saleOrder/newList',
  create: '/issueCard/edit',
  edit: '/issueCard/edit',
  detail: '/issueCard/detail',
  audit: '/issueCard/examine',
  invalidMasData: '/issueCard/cancel',
  delMasData: '/issueCard/batchDelate',
  getProduceProcessFlow: '/issueCard/processTableList',
  callProduceTaskBills: '/issueCard/taskList',
  callProduceSewingScheduling: '/sewingScheduling/sewingSchedulingList',
  getSewingSchedulingDetail: '/issueCard/sewingDetail', // 获取后道排单明细数据(去除已发卡的数量)
  sewingSelDetail: '/issueCard/sewingSelDetail', // 获取后道排单明细数据（选择）
  printData: '/issueCard/print',
  issueCard: '/issueCard/setRfidInfo',
  cancelCard: '/issueCard/cancelCard',
  issueCardImplement: '/issueCard/updateRfid',
  callScheduleProduction: '/issueCard/schedulingList',
  getRelatedProcess: '/issueCard/getProcessTable',
  leftDetail: '/issueCard/leftDetail',
}

export const produceWhiteBilletInspectionUrl = {
  getByBarcode: '/whiteInspection/weavingYieldList',
  search: '/whiteInspection/list',
  list: '/whiteInspection/list',
  create: '/whiteInspection/save',
  edit: '/whiteInspection/save',
  audit: '/whiteInspection/batchAudit',
  invalidMasData: '/whiteInspection/canceled',
  delMasData: '/whiteInspection/remove',
  summary: '/whiteInspection/pageQualityYieIdSummary',
  defectiveSummary: '/whiteInspection/qualityYieldReport',
}
export const proofingWhiteBilletInspectionUrl = {
  getByBarcode: '/proofWhiteInspection/weavingYieldList',
  search: '/proofWhiteInspection/list',
  list: '/proofWhiteInspection/list',
  create: '/proofWhiteInspection/save',
  edit: '/proofWhiteInspection/save',
  audit: '/proofWhiteInspection/batchAudit',
  delMasData: '/proofWhiteInspection/remove',
  summary: '/proofWhiteInspection/pageQualityYieIdSummary',
  defectiveSummary: '/proofWhiteInspection/qualityYieldReport',
}

export const produceTurnoverUrl = {
  getByBarcode: '/handOver/handoverOrderScan',
  search: '/handOver/list',
  list: '/handOver/list',
  create: '/handOver/save',
  edit: '/handOver/save',
  detail: '/handOver/detail',
  audit: '/handOver/batchExamine',
  invalidMasData: '/handOver/canceled',
  // auditGiveup: '/handOver/batchCancel',
  delMasData: '/handOver/batchDelate',
  sign: '/handOver/batchSign',
  signReverse: '/handOver/batchReverseSign',
}

export const produceWhiteBlankUrl = {
  getByBarcode: '/whiteBlank/whiteInspectionScan',
  search: '/whiteBlank/list',
  list: '/whiteBlank/list',
  create: '/whiteBlank/edit',
  edit: '/whiteBlank/edit',
  detail: '/whiteBlank/detail',
  audit: '/whiteBlank/examine',
  invalid: '/whiteBlank/canceled',
  delMasData: '/whiteBlank/remove',
}

export const proofingFrontOutputUrl = {
  getByBarcode: '/prodProcessTable/scanQrGetScheduleData',
  save: '/prodYield/save',
  search: '/prodYield/list',
  list: '/prodYield/list',
  // edit: '/prodProcessTable/sewing-edit',
  // audit: '/prodProcessTable/sewing-audit',
  // rowRemove: '/prodProcessTable/sewing-del',
  // recordList: '/prodProcessTable/sewing-approvalRecord',
  summary: '/machineSchedule/reportList',
  getBillConfig: '/proofingWeaveYield/getBillConfig',
}

export const proofingDyeOutReportUrl = {
  getByBarcode: '/proofingDyeEmit/getProofingDyeEmitByBarcode',
  save: '/proofingDyeEmit/proofingDyeEmitSave',
  search: '/proofingDyeEmit/dyeEmitQuery',
  edit: '/proofingDyeEmit/edit',
  getBillConfig: '/proofingDyeEmit/getBillConfig',
  audit: '/proofingDyeEmit/audit',
  rowRemove: '/proofingDyeEmit/rowRemove',
}

export const proofingDyeInReportUrl = {
  getByBarcode: '/proofingDyeRecover/getProofingDyeRecoverByBarcode',
  save: '/proofingDyeRecover/ProofingDyeRecoverSave',
  search: '/proofingDyeRecover/dyeRecoverQuery',
  edit: '/proofingDyeRecover/edit',
  getBillConfig: '/proofingDyeRecover/getBillConfig',
  audit: '/proofingDyeRecover/audit',
  rowRemove: '/proofingDyeRecover/rowRemove',
}

export const proofingDyeCheckReportUrl = {
  getByBarcode: '/ProofingDyeQuality/getProofingDyeQualityByBarcode',
  save: '/ProofingDyeQuality/proofingDyeQualitySave',
  search: '/ProofingDyeQuality/dyeQualityQuery',
  edit: '/ProofingDyeQuality/edit',
  getBillConfig: '/ProofingDyeQuality/getBillConfig',
  audit: '/ProofingDyeQuality/audit',
  rowRemove: '/ProofingDyeQuality/rowRemove',
}

export const proofingWhiteBilletUrl = {
  getByBarcode:
    '/proofingWeaveWhiteBilletQuality/getProofingWhiteBilletQualitByBarcode',
  save: '/proofingWeaveWhiteBilletQuality/proofingWeavingSave',
  search: '/proofingWeaveWhiteBilletQuality/whiteBilletQualityQuery',
  edit: '/proofingWeaveWhiteBilletQuality/edit',
  getBillConfig: '/proofingWeaveWhiteBilletQuality/getBillConfig',
  audit: '/proofingWeaveWhiteBilletQuality/audit',
  rowRemove: '/proofingWeaveWhiteBilletQuality/rowRemove',
}

export const proofingLoomCheckUrl = {
  getByBarcode: '/prodYield/scanQrGetYieIdData',
  save: '/prodYield/save',
  search: '/prodYield/list',
  edit: '/prodYield/save',
  getBillConfig: '/proofingWeaveWhiteBilletQuality/getBillConfig',
  audit: '/prodYield/audit',
  rowRemove: '/prodYield/remove',
}

export const proofingProgressUrl = {
  list: '/proofingProgress/progressQuery',
  save: '/proofingProgress/settingSave',
  delete: '/proofingProgress/settingRemove',
  settingList: '/proofingProgress/settingList',
  progressDetail: '/proofingProgress/progressDetail',
}

export const proofingPreSampleStatisticsUrl = {
  list: '/proofTally/list',
  search: '/proofTally/list',
}

// 收发存报表
export const warehouseRdsSummaryUrl = {
  list: '/report/risReport',
  search: '/report/risReport',
}

export const proofingSampleCountStatisticsUrl = {
  list: '/proofTally/proofTallList',
  search: '/proofTally/proofTallList',
}

export const proofingStyleUrl = {
  list: '/samp-style-info/list',
  search: '/samp-style-info/list',
  create: '/samp-style-info/edit',
  edit: '/samp-style-info/edit',
  detail: '/samp-style-info/detail',
  updateStatus: '/samp-style-info/update-state',
}

export const proofingTypeUrl = {
  list: '/samp-template_type/list',
  search: '/samp-template_type/list',
  create: '/samp-template_type/edit',
  edit: '/samp-template_type/edit',
  detail: '/samp-template_type/detail',
  updateStatus: '/samp-template_type/update-state',
}

export const proofingProcessUrl = {
  list: '/samp-process/list',
  search: '/samp-process/list',
  create: '/samp-process/edit',
  edit: '/samp-process/edit',
  detail: '/samp-process/detail',
  updateStatus: '/samp-process/audit',
}

export const proofingYieldUrl = {
  list: '/proofingYield/list',
  search: '/proofingYield/list',
  delMasData: '/proofingYield/remove',
  summary: '/weavingYield/weavingYieldSummary',
}

export const proofingDyeEmitComparisonUrl = {
  list: '/proofingApplyComparisonTable/pageApplyDyeEmit',
  search: '/proofingApplyComparisonTable/pageApplyDyeEmit',
}

export const outsourceDyeProgressUrl = {
  list: '/osreport/dyeingProgressForOsOrder',
  search: '/osreport/dyeingProgressForOsOrder',
}

export const proofingSummaryIssuingUrl = {
  list: '/proofingApplySummary/pageIssuingSummary',
  search: '/proofingApplySummary/pageIssuingSummary',
}

export const proofingDyeRecoveryComparisonUrl = {
  list: '/proofingApplyComparisonTable/pageApplyDyeRecoveryEmit',
  search: '/proofingApplyComparisonTable/pageApplyDyeRecoveryEmit',
}

export const proofingBackReportUrl = {
  list: '/proofingBackYield/proofingBackReportedQuery',
  search: '/proofingBackYield/proofingBackReportedQuery',
  billConfig: '/proofingBackYield/getBillConfig',
  delMasData: '/proofingBackYield/rowRemove',
  edit: '/proofingBackYield/proofingBackSave',
  scanCannotChange: '/proofingBackYield/getProofingIssuingByBarcode',
  scanCanChange: '/proofingBackYield/getProofingIssuingByModifyBarcode',
  audit: '/proofingBackYield/audit',
}

export const proofingBackQualityUrl = {
  list: '/proofingBackQuality/list',
  search: '/proofingBackQuality/list',
  detail: '/proofingBackQuality/detail',
  billConfig: '/proofingBackQuality/getBillConfig',
  delMasData: '/proofingBackQuality/rowRemove',
  edit: '/proofingBackQuality/edit',
  scan: '/proofingBackQuality/getProofingBackIssuingByBarcode',
  audit: '/proofingBackQuality/audit',
  submit: '/proofingBackQuality/submit',
}

export const fileStorageUrl = {
  folderList: '/minio/folderList',
  createFolder: '/minio/createFolder',
  createBucket: '/minio/createBucket',
  uploadFile: '/minio/upload',
  fileList: '/minio/fileList',
  operationRecord: '/minio/operationRecord',
  remove: '/minio/delete',
  publicFileUpload: '/minio/uploadFile',
}

export const proofingApplyUrl = {
  list: '/proofingApply/list',
  search: '/proofingApply/list',
  create: '/proofingApply/sizeCrossSave',
  edit: '/proofingApply/sizeCrossSave',
  detail: '/proofingApply/detail',
  updateStatus: '/proofingApply/audit',
  delMasData: '/proofingApply/delMasData',
  copyWholeBill: '/proofingApply/proofingApplyCopy',
  findBomByApplyId: '/proofingApply/findBomByApplyId',
  dtls: '/proofing/add-qty', // 单据明细/数量
  genDtlsTwoDimensional: '/proofingApply/twoDimeGenData',
  delDtl: '/proofingApply/delSlaveData', // 删除单据明细单条
  delComponent: '/proofingApply/delCmtData', //删除部位从表记录
  delQuoted: '/proofingApply/delDyeQuoteData', // 删除染色打样报价
  delBackSewings: '/proofingApply/delSewingProcess', // 删除后道缝制工序
  audit: '/proofingApply/audit',
  invalidMasData: '/proofingApply/canceled',
  backSave: '/proofingApply/backSave',
  placeTask: '/proofingApply/placeProdTask',
  reverseTask: '/proofingApply/unPlaceProdTask',
  summary: '/proofingApplySummary/pageSummary',
  sign: '/proofingApply/sign',
  selectProofingMaker: '/proofingApply/selectProofingMaker',
  platenAssign: '/proofingApply/platenAssign',
  reversePlatenAssign: '/proofingApply/reversePlatenAssign',
  uploadImg: '/proofingApply/uploadImg',
  patternAssignment: '/proofingApply/patternAssignment',
  getProofingArtifactPrintData: '/proofingBom/processSheetPrint',
  applyBomList: '/proofingApply/applyBomList',
}
export const proofingBackUrl = {
  list: '/proofingSewing/list',
  search: '/proofingSewing/list',
  create: '/proofingSewing/sizeCrossSave',
  edit: '/proofingSewing/sizeCrossSave',
  detail: '/proofingSewing/detail',
  copyWholeBill: '/proofingSewing/proofingSewingCopy',
  updateStatus: '/proofingSewing/audit',
  delMasData: '/proofingSewing/delMasData',
  findBomByApplyId: '/proofingSewing/findBomByApplyId',
  dtls: '/proofing/add-qty', // 单据明细/数量
  genDtlsTwoDimensional: '/proofingSewing/twoDimeGenData',
  delDtl: '/proofingSewing/delSlaveData', // 删除单据明细单条
  delComponent: '/proofingSewing/delCmtData', //删除部位从表记录
  delQuoted: '/proofingSewing/delDyeQuoteData', // 删除染色打样报价
  delBackSewings: '/proofingSewing/delSewingProcess', // 删除后道缝制工序
  audit: '/proofingSewing/audit',
  invalidMasData: '/proofingSewing/canceled',
  backSave: '/proofingSewing/backSave',
  placeTask: '/proofingSewing/placeProdTask',
  reverseTask: '/proofingSewing/unPlaceProdTask',
  sign: '/proofingSewing/sign',
  selectProofingMaker: '/proofingSewing/selectProofingMaker',
  platenAssign: '/proofingSewing/platenAssign',
}

export const proofingDyeUrl = {
  list: '/proofingDye/pageList',
  search: '/proofingDye/pageList',
  edit: '/proofingDye/save',
  create: '/proofingDye/save',
  detail: '/proofingDye/detail',
  remove: '/proofingDye/remove',
  audit: '/proofingDye/audit',
  selectPartsData: '/proofingDye/selectPartsData',
  recordList: '/proofingDye/findBillApprovalRecord',
}
export const produceTaskBillUrl = {
  list: '/prodProcessTable/findTaskOder',
  search: '/prodProcessTable/findTaskOder',
}

export const produceTaskItemUrl = {
  list: '/prodProcessTable/findTaskItem',
  search: '/prodProcessTable/findTaskItem',
}

export const examineInventoryUrl = {
  list: '/inventory/list',
  search: '/inventory/list',
}

export const produceProcessFlowSubUrl = {
  list: '/prodProcessTable/subList',
  search: '/prodProcessTable/subList',
  create: '/prodProcessTable/subSave',
  edit: '/prodProcessTable/subSave',
  delMasData: '/prodProcessTable/subRemove',
}

export const produceProcessFlowUrl = {
  list: '/prodProcessTable/list',
  search: '/prodProcessTable/list',
  create: '/prodProcessTable/save',
  edit: '/prodProcessTable/save',
  detail: '/prodProcessTable/detail',
  delMasData: '/prodProcessTable/delMas',
  delSlaveData: '/prodProcessTable/delSlave',
  invalid: '/prodProcessTable/setNullify',
  audit: '/prodProcessTable/audit',
  produceOrderList: '/prodProcessTable/prodOrderList',
  template: '/prodProcessTable/importProcessTableTemplate',
  import: '/prodProcessTable/importProcessTableData',
}

export const proofingIssuingUrl = {
  list: '/proofingIssuing/list',
  search: '/proofingIssuing/list',
  create: '/proofingIssuing/save',
  edit: '/proofingIssuing/save',
  detail: '/proofingIssuing/detail',
  delMasData: '/proofingIssuing/delMasData',
  batchDetail: '/proofingIssuing/callPfApply',
  updateStatus: '/proofingIssuing/update-state',
  delSlaveData: '/proofingIssuing/delSlaveData',
  issueCard: '/proofingIssuing/setRfidInfo',
  backProcedure: '/proofingIssuing/findPfSewingByApplyId',
  saveBackProcedure: '/proofingIssuing/saveSewingProcess',
  audit: '/proofingIssuing/audit',
  invalidMasData: '/proofingIssuing/canceled',
  callBackProofing: '/proofingIssuing/callBackProofing',
  callBackProofingDetail: '/proofingIssuing/callBackProofingDetail',
}

export const scheduleProduceTaskUrl = {
  list: '/prodTask/list',
  search: '/prodTask/list',
  create: '/prodTask/save',
  edit: '/prodTask/save',
  detail: '/prodTask/detail',
  delMasData: '/prodTask/delMas',
  delSlaveData: '/prodTask/delSlave',
  updateParams: '/prodTask/updateTaskWeavingParam',
  calculateFrontWayWorkSection: '/prodTask/calSwingSectionData',
  calculateDyeWorkSection: '/prodTask/calDyeSection',
  delFrontWayWorkSection: '/prodTask/delSwingWorkSection',
  delDyeWorkSection: '/prodTask/delDyeWorkSection',
  recordList: '/prodTask/findBillApprovalRecord',
  audit: '/prodTask/audit',
  findTaskSchedulingRecord: '/prodTask/findTaskSchedulingRecord',
  selectProdScheduDtl: '/prodSchedule/selectProdScheduDtl',
  setFinished: '/prodTask/setFinished',
  summary: '/reportPreview/taskReport',
  materialRequireConfigPrint: '/prodTask/materialRequireConfigPrint',
}
export const scheduleProduceOrderUrl = {
  list: '/prodOrder/list',
  search: '/prodOrder/list',
  mainSave: '/prodOrder/mainSave',
  save: '/prodOrder/save',
  delSlave: '/prodOrder/delSlave',
  delMas: '/prodOrder/delMas',
  audit: '/prodOrder/audit',
  detail: '/prodOrder/detail',
  itemDetail: '/prodOrder/getDetailByIdItemId',
  setNullify: '/prodOrder/setNullify',
  queryOrderList: '/prodOrder/queryList',
  queryProofingApplyList: '/proofingApply/queryList',
  getCurrDate: '/system/getCurrDate',
  bomDetail: '/prodOrder/selectMaterialBomDetail',
  genWeavingRatio: '/prodOrder/genWeavingratio',
  getDtlDetailWithBomByItem: '/prodOrder/getDtlDetailWithBomByItem',
  recordList: '/prodOrder/findBillApprovalRecord',
  findMftWeavingratios: '/prodOrder/findMftWeavingratios',
  findMftWeavingratiosDetail: '/prodOrder/findMftWeavingratiosDetail',
  genMft: '/prodOrder/genMft',
  selectMftDetail: '/prodOrder/selectMftDetail',
  selectMftSizeCrossDetail: '/prodOrder/selectMftSizeCrossDetail',
  selectMftListSizeCrossDetail: '/prodOrder/selectMftListSizeCrossDetail',
  delMutf: '/prodOrder/delMutf',
  mftingFindWeavingratios: '/prodOrder/mfting-findWeavingratios',
  mftingFindWeavingratiosDetail: '/prodOrder/mfting-findWeavingratiosDetail',
  mftingGenMft: '/prodOrder/mfting-genMft',
  mftingSelectDetail: '/prodOrder/mfting-selectDetail',
  mftingSelectSizeCrossDetail: '/prodOrder/mfting-selectSizeCrossDetail',
  mftingSelectListSizeCrossDetail:
    '/prodOrder/mfting-SelectListSizeCrossDetail',
  mftingDelMutf: '/prodOrder/mfting-delMutf',
  selectLogoutWeight: '/prodOrder/materialsUsage-selectLogoutWeight',
  selectNeedMateSizeCrossDetail:
    '/prodOrder/materialDosageSelectNeedMateSizeCrossDetail',
  materialDosageGenData: '/prodOrder/materialDosageGenData',
  materialDosageSelectSizeCrossDetail:
    '/prodOrder/materialDosageSelectSizeCrossDetail',
  selectSizeListByMasIdItem: '/prodOrder/selectSizeListByMasIdItem',
  selectColorListByMasIdItem: '/prodOrder/selectColorListByMasIdItem',
  excipientGenData: '/prodOrder/excipientGenData',
  excipientBomSelectSizeCrossDetail:
    '/prodOrder/excipientBomSelectSizeCrossDetail',
  packagingGenData: '/prodOrder/packagingGenData',
  packagingBomSelectSizeCrossDetail:
    '/prodOrder/packagingBomSelectSizeCrossDetail',
  weavingRatioRemove: '/prodOrder/weavingratio-remove',
  materialsUsageRemove: '/prodOrder/materialsUsage-remove',
  excipientRemove: '/prodOrder/excipient-remove',
  packagingRemove: '/prodOrder/packaging-remove',
}

export const scheduleProduceBomUrl = {
  list: '/prodMaterial/list',
  search: '/prodMaterial/list',
  mainSave: '/prodMaterial/mainSave',
  save: '/prodMaterial/save',
  delSlave: '/prodMaterial/delSlaveData',
  delMas: '/prodMaterial/delMas',
  audit: '/prodMaterial/audit',
  detail: '/prodMaterial/detail',
  itemDetail: '/prodMaterial/getDetailByIdItemId',
  setNullify: '/prodMaterial/setNullify',
  queryOrderList: '/prodMaterial/queryList',
  queryProofingApplyList: '/proofingApply/queryList',
  getCurrDate: '/system/getCurrDate',
  bomDetail: '/prodMaterial/selectMaterialBomDetail',
  genWeavingRatio: '/prodMaterial/genWeavingratio',
  getDtlDetailWithBomByItem: '/prodMaterial/getDtlDetailWithBomByItem',
  recordList: '/prodMaterial/findBillApprovalRecord',
  findMftWeavingratios: '/prodMaterial/findMftWeavingratios',
  findMftWeavingratiosDetail: '/prodMaterial/findMftWeavingratiosDetail',
  genMft: '/prodMaterial/genMft',
  selectMftDetail: '/prodMaterial/selectMftDetail',
  selectMftSizeCrossDetail: '/prodMaterial/selectMftSizeCrossDetail',
  selectMftListSizeCrossDetail: '/prodMaterial/selectMftListSizeCrossDetail',
  delMutf: '/prodMaterial/delMutf',
  mftingFindWeavingratios: '/prodMaterial/mfting-findWeavingratios',
  mftingFindWeavingratiosDetail: '/prodMaterial/mfting-findWeavingratiosDetail',
  mftingGenMft: '/prodMaterial/mfting-genMft',
  mftingSelectDetail: '/prodMaterial/mfting-selectDetail',
  mftingSelectSizeCrossDetail: '/prodMaterial/mfting-selectSizeCrossDetail',
  mftingSelectListSizeCrossDetail:
    '/prodMaterial/mfting-SelectListSizeCrossDetail',
  mftingDelMutf: '/prodMaterial/mfting-delMutf',
  selectLogoutWeight: '/prodMaterial/materialsUsage-selectLogoutWeight',
  selectNeedMateSizeCrossDetail:
    '/prodMaterial/materialDosageSelectNeedMateSizeCrossDetail',
  materialDosageGenData: '/prodMaterial/materialDosageGenData',
  materialDosageSelectSizeCrossDetail:
    '/prodMaterial/materialDosageSelectSizeCrossDetail',
  selectSizeListByMasIdItem: '/prodMaterial/selectSizeListByMasIdItem',
  selectColorListByMasIdItem: '/prodMaterial/selectColorListByMasIdItem',
  excipientGenData: '/prodMaterial/excipientGenData',
  excipientBomSelectSizeCrossDetail:
    '/prodMaterial/excipientBomSelectSizeCrossDetail',
  packagingGenData: '/prodMaterial/packagingGenData',
  packagingBomSelectSizeCrossDetail:
    '/prodMaterial/packagingBomSelectSizeCrossDetail',
  weavingRatioRemove: '/prodMaterial/weavingratio-remove',
  materialsUsageRemove: '/prodMaterial/materialsUsage-remove',
  excipientRemove: '/prodMaterial/excipient-remove',
  packagingRemove: '/prodMaterial/packaging-remove',
}

export const proofingFrontWeavingPriceUrl = {
  list: '/proofingBom/list',
  search: '/proofingBom/list',
  save: '/unitPrice/save',
  detail: '/unitPrice/detail',
  copy: '/unitPrice/copyCostList',
}

export const produceOrderWeavingPriceUrl = {
  list: '/saleOrder/list',
  search: '/saleOrder/list',
  save: '/saleOrderPrice/save',
  detail: '/saleOrderPrice/detail',
  copy: '/saleOrderPrice/copyCostList',
}

export const proofingFrontBomUrl = {
  list: '/proofingBom/list',
  search: '/proofingBom/list',
  mainSave: '/proofingBom/mainSave',
  save: '/proofingBom/save',
  delSlave: '/proofingBom/delSlaveData',
  delMas: '/proofingBom/delMas',
  audit: '/proofingBom/audit',
  detail: '/proofingBom/detail',
  copyWholeBill: '/proofingBom/proofingBomCopy',
  itemDetail: '/proofingBom/getDetailByIdItemId',
  setNullify: '/proofingBom/setNullify',
  selectSaleParts: '/proofingBom/selectPfParts',
  queryOrderList: '/proofingBom/queryList',
  queryProofingApplyList: '/proofingApply/queryList',
  getCurrDate: '/system/getCurrDate',
  bomDetail: '/proofingBom/selectMaterialBomDetail',
  genWeavingRatio: '/proofingBom/genWeavingratio',
  getDtlDetailWithBomByItem: '/proofingBom/getDtlDetailWithBomByItem',
  recordList: '/proofingBom/findBillApprovalRecord',
  findMftWeavingratios: '/proofingBom/findMftWeavingratios',
  findMftWeavingratiosDetail: '/proofingBom/findMftWeavingratiosDetail',
  genMft: '/proofingBom/genMft',
  selectMftDetail: '/proofingBom/selectMftDetail',
  selectMftSizeCrossDetail: '/proofingBom/selectMftSizeCrossDetail',
  selectMftListSizeCrossDetail: '/proofingBom/selectMftListSizeCrossDetail',
  delMutf: '/proofingBom/delMutf',
  mftingFindWeavingratios: '/proofingBom/mfting-findWeavingratios',
  mftingFindWeavingratiosDetail: '/proofingBom/mfting-findWeavingratiosDetail',
  mftingGenMft: '/proofingBom/mfting-genMft',
  mftingSelectDetail: '/proofingBom/mfting-selectDetail',
  mftingSelectSizeCrossDetail: '/proofingBom/mfting-selectSizeCrossDetail',
  mftingSelectListSizeCrossDetail:
    '/proofingBom/mfting-SelectListSizeCrossDetail',
  mftingDelMutf: '/proofingBom/mfting-delMutf',
  selectLogoutWeight: '/proofingBom/materialsUsage-selectLogoutWeight',
  selectNeedMateSizeCrossDetail:
    '/proofingBom/materialDosageSelectNeedMateSizeCrossDetail',
  materialDosageGenData: '/proofingBom/materialDosageGenData',
  materialDosageSelectSizeCrossDetail:
    '/proofingBom/materialDosageSelectSizeCrossDetail',
  selectSizeListByMasIdItem: '/proofingBom/selectSizeListByMasIdItem',
  selectColorListByMasIdItem: '/proofingBom/selectColorListByMasIdItem',
  excipientGenData: '/proofingBom/excipientGenData',
  excipientBomSelectSizeCrossDetail:
    '/proofingBom/excipientBomSelectSizeCrossDetail',
  packagingGenData: '/proofingBom/packagingGenData',
  packagingBomSelectSizeCrossDetail:
    '/proofingBom/packagingBomSelectSizeCrossDetail',
  weavingRatioRemove: '/proofingBom/weavingratio-remove',
  materialsUsageRemove: '/proofingBom/materialsUsage-remove',
  excipientRemove: '/proofingBom/excipient-remove',
  packagingRemove: '/proofingBom/packaging-remove',
  selectApplyMaker: '/proofingBom/selectApplyMaker',
  getPrintData: '/proofingBom/sampleProcessPrint',
}

export const scheduleProduceExcipientBomUrl = {
  findTaskDatas: '/prodExcipient/findTaskDatas',
  list: '/prodExcipient/list',
  search: '/prodExcipient/list',
  save: '/prodExcipient/save',
  delMas: '/prodExcipient/delMas',
  audit: '/prodExcipient/audit',
  invalidMasData: '/prodExcipient/canceled',
  detail: '/prodExcipient/detail',
  selectItemBomDetail: '/prodExcipient/selectItemBomDetail',
  recordList: '/prodExcipient/findBillApprovalRecord',
  findSaleDtlLst: '/prodExcipient/findSaleDtlLst',
}

export const scheduleProducePackingBomUrl = {
  findTaskDatas: '/prodPackaging/findTaskDatas',
  list: '/prodPackaging/list',
  search: '/prodPackaging/list',
  save: '/prodPackaging/save',
  delMas: '/prodPackaging/delMas',
  audit: '/prodPackaging/audit',
  invalidMasData: '/prodPackaging/canceled',
  detail: '/prodPackaging/detail',
  selectItemBomDetail: '/prodPackaging/selectItemBomDetail',
  recordList: '/prodPackaging/findBillApprovalRecord',
  findSaleDtlLst: '/prodPackaging/findSaleDtlLst',
}

export const produceIssuingUrl = {
  list: '/prodSewingIssuing/list',
  search: '/prodSewingIssuing/list',
  create: '/prodSewingIssuing/save',
  edit: '/prodSewingIssuing/save',
  detail: '/prodSewingIssuing/detail',
  batchDetail: '/prodSewingIssuing/callTaskDetail',
  delSlaveData: '/prodSewingIssuing/delSlaveData',
  remove: '/prodSewingIssuing/remove',
  issueCard: '/prodSewingIssuing/setRfidInfo',
  cancleRfidInfo: '/prodSewingIssuing/cancleRfidInfo',
  nullifyRfidInfo: '/prodSewingIssuing/nullifyRfidInfo',
  audit: '/prodSewingIssuing/audit',
  invalidMasData: '/prodSewingIssuing/canceled',
  recordList: '/prodSewingIssuing/findBillApprovalRecord',
}

export const weavingRatioUrl = {
  list: '/weavingRatio/list',
  search: '/weavingRatio/list',
  create: '/weavingRatio/save',
  edit: '/weavingRatio/save',
  detail: '/weavingRatio/detail',
  delMasData: '/weavingRatio/remove',
  updateStatus: '/weavingRatio/update-state',
  checkNameUnique: '/weavingRatio/checkNameUnique',
  checkCodeUnique: '/weavingRatio/checkCodeUnique',
}

export const proofingProcessPriceUrl = {
  list: '/proofingProcessPrice/list',
  search: '/proofingProcessPrice/list',
  create: '/proofingProcessPrice/save',
  edit: '/proofingProcessPrice/save',
  detail: '/proofingProcessPrice/detail',
  delMasData: '/proofingProcessPrice/delMasData',
  updateStatus: '/proofingProcessPrice/update-state',
  delSlaveData: '/proofingProcessPrice/delSlaveData',
}

export const produceTechLevelUrl = {
  list: '/technical-Level/list',
  search: '/technical-Level/list',
  create: '/technical-Level/edit',
  edit: '/technical-Level/edit',
  detail: '/technical-Level/detail',
  updateStatus: '/technical-Level/update-state',
}

export const produceQualityInspectionUrl = {
  list: '/qltStd/list',
  search: '/qltStd/list',
  create: '/qltStd/save',
  edit: '/qltStd/save',
  detail: '/qltStd/detail',
  deleteMas: '/qltStd/delMasData',
  delSlaveData: '/qltStd/delSlaveData',
  audit: '/qltStd/audit', // 添加审核URL
  invalidMasData: '/qltStd/canceled',
}

export const produceQualityInspectionTypeUrl = {
  list: '/qltType/list',
  search: '/qltType/list',
  create: '/qltType/save',
  edit: '/qltType/save',
  detail: '/qltType/detail',
  updateStatus: '/qltType/update-state',
}

export const produceInspectionItemUrl = {
  list: '/inspectionItem/list',
  search: '/inspectionItem/list',
  create: '/inspectionItem/save',
  edit: '/inspectionItem/save',
  delMasData: '/inspectionItem/remove',
  checkCodeUnique: '/inspectionItem/checkCodeUnique',
  checkNameUnique: '/inspectionItem/checkNameUnique',
  detail: '/inspectionItem/detail',
  updateStatus: '/inspectionItem/update-state',
}

export const produceProcessTypeUrl = {
  list: '/processType/list',
  search: '/processType/list',
  create: '/processType/save',
  edit: '/processType/save',
  detail: '/processType/detail',
  updateStatus: '/processType/update-state',
}

export const produceProcessUrl = {
  list: '/process/list',
  search: '/process/list',
  create: '/process/save',
  edit: '/process/save',
  detail: '/process/detail',
  updateStatus: '/process/update-state',
  template: '/process/importProcessTemplate',
  import: '/process/importProcessData',
  export: '/process/export',
}

export const produceWeavingYieldUrl = {
  list: '/weavingYield/weavingProductionReport',
  search: '/weavingYield/weavingProductionReport',
}

export const produceWeavingYieldSalaryUrl = {
  list: '/weavingYield/weavingWageReport',
  search: '/weavingYield/weavingWageReport',
}

export const produceTechDyeingUrl = {
  list: '/dyeing/list',
  search: '/dyeing/list',
  create: '/dyeing/edit',
  edit: '/dyeing/edit',
  detail: '/dyeing/detail',
  delMasData: '/dyeing/remove',
  updateStatus: '/dyeing/update-state',
  template: '/dyeing/importDyeingTemplate',
  import: '/dyeing/importDyeingData',
  export: '/dyeing/export',
}

export const proofingMasterUrl = {
  list: '/proofMaker/list',
  search: '/proofMaker/list',
  create: '/proofMaker/edit',
  edit: '/proofMaker/edit',
  detail: '/proofMaker/detail',
  delMasData: '/proofMaker/remove',
  updateStatus: '/proofMaker/updateStatus',
}

export const proofingClothingPartUrl = {
  list: '/clothingPart/list',
  search: '/clothingPart/list',
  create: '/clothingPart/save',
  edit: '/clothingPart/save',
  detail: '/clothingPart/detail',
  updateStatus: '/clothingPart/update-state',
  delMasData: '/clothingPart/remove',
  import: '/clothingPart/importClothingExportData',
  export: '/clothingPart/partExport',
  template: '/clothingPart/importClothingExport',
}

export const departmentProcessUrl = {
  list: '/deptAttri/list',
  search: '/deptAttri/list',
  create: '/deptAttri/edit',
  edit: '/deptAttri/edit',
  detail: '/deptAttri/detail',
  updateStatus: '/deptAttri/updateStatus',
  delMasData: '/deptAttri/remove',
}

export const baseCommentUrl = {
  list: '/CommentModel/list',
  search: '/CommentModel/list',
  create: '/CommentModel/save',
  edit: '/CommentModel/save',
  delMasData: '/CommentModel/remove',
}

export const produceProcessNodeUrl = {
  list: '/processNodes/list',
  search: '/processNodes/list',
  create: '/processNodes/save',
  edit: '/processNodes/save',
  detail: '/processNodes/detail',
  updateStatus: '/processNodes/update-state',
}

export const materialFontUrl = {
  list: '/font/list',
  search: '/font/list',
  create: '/font/edit',
  edit: '/font/edit',
  detail: '/font/detail',
  updateStatus: '/font/update-state',
}

export const materialSizeRuleUrl = {
  list: '/size-rule/list',
  search: '/size-rule/list',
  create: '/size-rule/add',
  edit: '/size-rule/add',
  detail: '/size-rule/detail',
  updateStatus: '/size-rule/update-state',
  delete: '/size-rule/remove',
}

export const materialProgramUrl = {
  list: '/proparm/list',
  search: '/proparm/list',
  create: '/proparm/edit',
  edit: '/proparm/edit',
  updateStatus: '/proparm/update-state',
}

export const materialSizeUrl = {
  list: '/size/list',
  search: '/size/list',
  create: '/size/edit',
  edit: '/size/edit',
  detail: '/size/detail',
  updateStatus: '/size/update-state',
  template: '/size/importSizeTemplate',
  import: '/size/importSizeData',
  export: '/size/export',
  sortMap: '/size/sortMap',
}

export const materialUnitUrl = {
  list: '/unit/list',
  search: '/unit/list',
  create: '/unit/edit',
  edit: '/unit/edit',
  detail: '/unit/detail',
  updateStatus: '/unit/update-state',
}

export const materialColorUrl = {
  list: '/color/list',
  search: '/color/list',
  create: '/color/edit',
  edit: '/color/edit',
  detail: '/color/detail',
  updateStatus: '/color/update-state',
  template: '/color/importColorTemplate',
  import: '/color/importColorData',
  export: '/color/export',
}

export const materialBasStyleUrl = {
  list: '/style/list',
  search: '/style/list',
  create: '/style/edit',
  edit: '/style/edit',
  detail: '/style/detail',
  updateStatus: '/style/update-state',
}

export const materialBasPartsUrl = {
  list: '/parts/list',
  search: '/parts/list',
  create: '/parts/save',
  edit: '/parts/save',
  detail: '/parts/detail',
  delMasData: '/parts/remove',
  updateStatus: '/parts/update-state',
}

export const materialBasColorSystemUrl = {
  list: '/color-system/list',
  search: '/color-system/list',
  create: '/color-system/edit',
  edit: '/color-system/edit',
  detail: '/color-system/detail',
  updateStatus: '/color-system/update-state',
}

export const materialBasColorNumberUrl = {
  list: '/color-number/list',
  search: '/color-number/list',
  create: '/color-number/edit',
  edit: '/color-number/edit',
  detail: '/color-number/detail',
  updateStatus: '/color-number/update-state',
}

export const materialBasItemCategoryUrl = {
  list: '/item-category/tree',
  detail: '/item-category/detail',
  create: '/item-category/edit',
  edit: '/item-category/edit',
  delMasData: '/item-category/del',
  template: '/item-category/importBtTemplate',
  import: '/item-category/importData',
  export: '/item-category/export',
  throwingList: '/item-category/throwList',
}

export const materialProductAndSupplyUrl = {
  list: '/item/list',
  search: '/item/list',
  detail: '/item/detail',
  create: '/item/save',
  edit: '/item/save',
  delMasData: '/item/delMas',
  editParts: '/item/update-parts',
  editOthers: '/item/update-item',
  verify: '/item/verify',
  deleteParts: '/item/delParts',
  deleteUnits: '/item/delUnit',
  deleteTwists: '/item/delTwist',
  deleteStyles: '/item/delStyle',
  deleteSpecs: '/item/delSpef',
  deleteSizes: '/item/delSize',
  deleteFonts: '/item/delFont',
  deleteColors: '/item/delColor',
  deleteBatchNumbers: '/item/delBatch',
  selectItemAttributeByItemId: '/item/selectItemAttributeByItemId',
  template: '/item/importItemTemplate',
  import: '/item/importItemData',
  export: '/item/export',
}

export const materialTwistUrl = {
  list: '/twist/list',
  search: '/twist/list',
  detail: '/twist/detail',
  create: '/twist/edit',
  edit: '/twist/edit',
  updateStatus: '/twist/update-state',
  template: '/twist/importTwistTemplate',
  import: '/twist/importTwistData',
}

export const materialSpecUrl = {
  list: '/spef/list',
  search: '/spef/list',
  detail: '/spef/detail',
  create: '/spef/edit',
  edit: '/spef/edit',
  updateStatus: '/spef/update-state',
  template: '/spef/importSpefTemplate',
  import: '/spef/importSpefData',
}

export const materialBatchNumberUrl = {
  list: '/batch-number/list',
  search: '/batch-number/list',
  detail: '/batch-number/detail',
  create: '/batch-number/edit',
  edit: '/batch-number/edit',
  updateStatus: '/batch-number/update-state',
  template: '/batch-number/importBtTemplate',
  import: '/batch-number/importBtData',
  delMasData: '/batch-number/delete',
}

export const auxiliaryMachineUrl = {
  list: '/machine/list',
  search: '/machine/list',
  create: '/machine/edit',
  edit: '/machine/edit',
  updateStatus: '/machine/update-state',
  template: '/machine/importMachineTemplate',
  import: '/machine/importMachineData',
  export: '/machine/export',
}

export const outsourceTypeUrl = {
  list: '/ostype/list',
  search: '/ostype/list',
  create: '/ostype/add',
  edit: '/ostype/edit',
  detail: '/ostype/detail',
  // updateStatus: '/ostype/update-state',
  delete: '/ostype/remove',
}

export const warehouseInBoundOtherUrl = {
  list: '/storeotherin/list',
  search: '/storeotherin/list',
  create: '/storeotherin/save',
  edit: '/storeotherin/save',
  detail: '/storeotherin/detail',
  delete: '/storeotherin/remove',
  delSlaveData: '/storeotherin/removeStoreOtherDtl',
  audit: '/storeotherin/examineStoreOther',
  invalid: '/storeotherin/canceled',
}

export const produceHandoverUrl = {
  list: '/turnSheet/list',
  search: '/turnSheet/list',
  create: '/turnSheet/edit',
  edit: '/turnSheet/edit',
  detail: '/turnSheet/detail',
  delete: '/turnSheet/remove',
  // delSlaveData: '/turnSheet/removeStoreOtherDtl',
  // audit: '/turnSheet/examineStoreOther',
  // invalid: '/turnSheet/canceled',
}

export const outsourceIncomingMaterialProcessingOutBoundUrl = {
  list: '/os/incoming/fabrication/out/list',
  search: '/os/incoming/fabrication/out/list',
  create: '/os/incoming/fabrication/out/save',
  edit: '/os/incoming/fabrication/out/save',
  detail: '/os/incoming/fabrication/out/detail',
  delete: '/os/incoming/fabrication/out/remove',
  delSlaveData: '/os/incoming/fabrication/out/deleteDtl',
  audit: '/os/incoming/fabrication/out/examine',
  invalid: '/os/incoming/fabrication/out/canceled',
  osOrderDtl: '/os/incoming/fabrication/out/osOrderList',
  summary: '/os/incoming/fabrication/out/pageFabicationOutSummary',
}

export const outsourceIncomingMaterialProcessingInBoundUrl = {
  list: '/fabrication/list',
  search: '/fabrication/list',
  create: '/fabrication/save',
  edit: '/fabrication/save',
  detail: '/fabrication/detail',
  delete: '/fabrication/remove',
  delSlaveData: '/fabrication/removeLend',
  audit: '/fabrication/examine',
  invalid: '/fabrication/canceled',
  osOutBoundDtl: '/fabrication/osOutList',
  summary: '/fabrication/pageFabicationInSummary',
}

export const outsourceIncomingMaterialProcessingOrderUrl = {
  list: '/os/incoming/fabrication/order/list',
  search: '/os/incoming/fabrication/order/list',
  create: '/os/incoming/fabrication/order/save',
  edit: '/os/incoming/fabrication/order/save',
  detail: '/os/incoming/fabrication/order/detail',
  delete: '/os/incoming/fabrication/order/remove',
  delSlaveData: '/os/incoming/fabrication/order/removeLend',
  audit: '/os/incoming/fabrication/order/examineStoreOther',
  invalid: '/os/incoming/fabrication/order/canceled',
  summaryMaterial: '/os/incoming/fabrication/out/pageFabicationRequiresSummary',
  summary: '/os/incoming/fabrication/order/pageOrderInSummary',
}

export const outsourceIncomingMaterialProcessingOrderMaterialUrl = {
  list: '/os/incoming/fabrication/order/list',
  search: '/os/incoming/fabrication/order/list',
  create: '/os/incoming/fabrication/order/save',
  edit: '/os/incoming/fabrication/order/save',
  detail: '/os/incoming/fabrication/order/detail',
  delete: '/os/incoming/fabrication/order/remove',
  delSlaveData: '/os/incoming/fabrication/order/removeRequires',
  audit: '/os/incoming/fabrication/order/examineStoreOther',
  invalid: '/os/incoming/fabrication/order/canceled',
}

// 外协产品订单
export const outsourceOrderUrl = {
  list: '/order/list',
  search: '/order/list',
  create: '/order/save',
  edit: '/order/save',
  detail: '/order/detail',
  delete: '/order/remove',
  delSlaveData: '/order/removeSubtable',
  produceTaskBills: '/order/prodTaskList',
  produceTaskDtls: '/order/prodTaskDtlList',
  audit: '/order/examine',
  invalid: '/order/canceled',
  summary: '/order/pageOrderInSummary',
  getByBarcode: '/order/osScan',
  saveWithBarcode: '/order/saveSub',
  getSubDetail: '/order/subDetail',
  getProduceTaskDtlsWithSizeCross: '/order/taskList',
  getProcessList: '/order/processTableList',
}

// 外协物料订单
export const outsourceMaterialOrderUrl = {
  list: '/osMaterialOrder/list',
  search: '/osMaterialOrder/list',
  create: '/osMaterialOrder/save',
  edit: '/osMaterialOrder/save',
  detail: '/osMaterialOrder/detail',
  delete: '/osMaterialOrder/remove',
  delSlaveData: '/osMaterialOrder/removeLend',
  produceTaskBills: '/osMaterialOrder/taskDtlList',
  audit: '/osMaterialOrder/examine',
  invalid: '/osMaterialOrder/canceled',
  summary: '/osMaterialOrder/pageMaterOrderSummary',
}

// 发货出库
export const warehouseOutBoundDeliverUrl = {
  list: '/storedeliver/list',
  search: '/storedeliver/list',
  create: '/storedeliver/save',
  edit: '/storedeliver/save',
  detail: '/storedeliver/detail',
  delete: '/storedeliver/remove',
  delSlaveData: '/storedeliver/deleteDeliverDtl',
  audit: '/storedeliver/examineStoreDeliver',
  invalid: '/storedeliver/canceled',
  getSaleOrderDtl: '/storedeliver/saleOrderList',
}

// 调拨出入库核对表
export const warehouseDeployInBoundOutBoundVerifyUrl = {
  list: '/channelout/checkList',
  search: '/channelout/checkList',
}

// 采购进度表
export const purchaseInBoundVerifyUrl = {
  list: '/purch-material-order/purchaseProgress',
  search: '/purch-material-order/purchaseProgress',
}

// 采购入库核对表（新）
export const purchaseInBoundVerifySheetUrl = {
  list: '/purch-material-order/receiptVerification',
  search: '/purch-material-order/receiptVerification',
}

// 调拨出库
export const warehouseOutBoundDeployUrl = {
  list: '/channelout/list',
  search: '/channelout/list',
  create: '/channelout/save',
  edit: '/channelout/save',
  detail: '/channelout/detail',
  delete: '/channelout/remove',
  delSlaveData: '/channelout/deleteChannel',
  audit: '/channelout/examine',
  invalid: '/channelout/canceled',
}

// 调拨入库
export const warehouseInBoundDeployUrl = {
  list: '/channelin/list',
  search: '/channelin/list',
  create: '/channelin/save',
  edit: '/channelin/save',
  detail: '/channelin/detail',
  delete: '/channelin/remove',
  delSlaveData: '/channelin/deleteChannel',
  audit: '/channelin/examine',
  invalid: '/channelin/canceled',
}

// 发货退库
export const warehouseInBoundDeliverReturnsUrl = {
  list: '/storedreturn/list',
  search: '/storedreturn/list',
  create: '/storedreturn/save',
  edit: '/storedreturn/save',
  detail: '/storedreturn/detail',
  delete: '/storedreturn/remove',
  delSlaveData: '/storedreturn/deleteDeliverReturnDtl',
  audit: '/storedreturn/examineDeliverReturn',
  invalid: '/storedreturn/canceled',
}

// 采购入库
export const warehouseInBoundPurchaseUrl = {
  list: '/storepurch/list',
  search: '/storepurch/list',
  create: '/storepurch/save',
  edit: '/storepurch/save',
  detail: '/storepurch/detail',
  delete: '/storepurch/remove',
  delSlaveData: '/storepurch/deletePurchDTL',
  audit: '/storepurch/examineStorePurch',
  invalid: '/storepurch/canceled',
  purchaseOrder: '/storepurch/purchMaterialOrder',
  purchaseOrderDtl: '/storepurch/purchMaterialOrderDetail',
}

// 采购退库
export const warehouseOutBoundPurchaseReturnsUrl = {
  list: '/storepurch_return/list',
  search: '/storepurch_return/list',
  create: '/storepurch_return/save',
  edit: '/storepurch_return/save',
  detail: '/storepurch_return/detail',
  delete: '/storepurch_return/remove',
  delSlaveData: '/storepurch_return/deletePurchReturnDtl',
  audit: '/storepurch_return/examineStorePurchReturn',
  invalid: '/storepurch_return/canceled',
  purchaseInboundList: '/storepurch_return/storePurchInvList',
}

// 车间领料退库
export const warehouseInBoundWorkshopRejectionUrl = {
  list: '/reject/list',
  search: '/reject/list',
  create: '/reject/save',
  edit: '/reject/save',
  detail: '/reject/detail',
  delete: '/reject/remove',
  delSlaveData: '/reject/deleteShopReject',
  audit: '/reject/examineShopReject',
  invalid: '/reject/canceled',
  summary: '/reject/pageShopRejectSummary',
  importData: '/reject/importRejectData',
  getTemplate: '/reject/importTemplate',
}

// 车间领料出库
export const warehouseOutBoundWorkshopPickupUrl = {
  list: '/shoppick/list',
  search: '/shoppick/list',
  create: '/shoppick/save',
  edit: '/shoppick/save',
  detail: '/shoppick/detail',
  delete: '/shoppick/remove',
  delSlaveData: '/shoppick/deleteShopPickup',
  audit: '/shoppick/examineDeliverReturn',
  invalid: '/shoppick/canceled',
  summary: '/shoppick/pageShopPickSummary',
  pickupPlan: '/shoppick/pickUpPlanList',
  pickupPlanDtl: '/shoppick/rewindDetail',
}

// 车间领料欠货表
export const warehouseWorkshopPickupShortageSummaryUrl = {
  list: '/shoppick/materialShortageWorkshopDue',
  search: '/shoppick/materialShortageWorkshopDue',
}

export const warehouseOutBoundOtherUrl = {
  list: '/storeotherout/list',
  search: '/storeotherout/list',
  create: '/storeotherout/save',
  edit: '/storeotherout/save',
  detail: '/storeotherout/detail',
  delete: '/storeotherout/remove',
  delSlaveData: '/storeotherout/removeStoreOtherDtl',
  audit: '/storeotherout/examineStoreOther',
  invalid: '/storeotherout/canceled',
}

export const produceWeavingClassUrl = {
  list: '/weavClass/list',
  search: '/weavClass/list',
  create: '/weavClass/edit',
  edit: '/weavClass/edit',
  detail: '/weavClass/detail',
  delMasData: '/weavClass/batchDelate',
  audit: '/weavClass/examine',
  invalid: '/weavClass/nullify',
  copy: '/weavClass/copy',
}

export const produceMachineRepairUrl = {
  list: '/machineRepair/list',
  search: '/machineRepair/list',
  create: '/machineRepair/edit',
  edit: '/machineRepair/edit',
  detail: '/machineRepair/detail',
  delMasData: '/machineRepair/batchDelete',
  audit: '/machineRepair/examine',
  invalid: '/machineRepair/canceled',
}

export const produceMachinePatrolPlanUrl = {
  list: '/machinePatrol/list',
  search: '/machinePatrol/list',
  create: '/machinePatrol/edit',
  edit: '/machinePatrol/edit',
  detail: '/machinePatrol/detail',
  delMasData: '/machinePatrol/remove',
  audit: '/machinePatrol/batchExamine',
}

export const produceMachinePatrolRegisterUrl = {
  list: '/patrolRegiste/list',
  search: '/patrolRegiste/list',
  create: '/patrolRegiste/edit',
  edit: '/patrolRegiste/edit',
  detail: '/patrolRegiste/detail',
  delMasData: '/patrolRegiste/remove',
  getByBarcode: '/patrolRegiste/machineScheduleList',
  audit: '/patrolRegiste/batchExamine',
  getPatrolPlan: '/patrolRegiste/machinePatrolPlan',
}

export const purchaseMaterialPlanUrl = {
  list: '/purchMaterialPlan/list',
  search: '/purchMaterialPlan/list',
  create: '/purchMaterialPlan/save',
  edit: '/purchMaterialPlan/save',
  detail: '/purchMaterialPlan/detail',
  delete: '/purchMaterialPlan/delMas',
  delSlaveData: '/purchMaterialPlan/delSlave',
  audit: '/purchMaterialPlan/audit',
  invalid: '/purchMaterialPlan/setNullify',
  recordList: '/purchMaterialPlan/findBillApprovalRecord',
  produceOrder: '/prodCalculation/findTaskLstWithMaterial',
  calculateMaterial: '/prodCalculation/calMaterial',
  summary: '/purchMaterialPlan/purchMaterialPlanSummary',
}

export const produceMaterialBomModifyUrl = {
  list: '/bomModify/list',
  search: '/bomModify/list',
  create: '/bomModify/edit',
  edit: '/bomModify/edit',
  detail: '/bomModify/detail',
  delete: '/bomModify/remove',
  audit: '/bomModify/examine',
  invalidMasData: '/bomModify/canceled',
  getMaterialDosage: '/bomModify/materialDosageTable',
}

export const purchaseMaterialOrderUrl = {
  list: '/purch-material-order/list',
  search: '/purch-material-order/list',
  create: '/purch-material-order/save',
  edit: '/purch-material-order/save',
  detail: '/purch-material-order/detail',
  delete: '/purch-material-order/delMas',
  delSlaveData: '/purch-material-order/delSlave',
  audit: '/purch-material-order/audit',
  invalid: '/purch-material-order/setNullify',
  recordList: '/purch-material-order/findBillApprovalRecord',
  purchasePlanList: '/purch-material-order/purchMaterialPlanList',
}

export const warehouseInBoundFinishedProductUrl = {
  list: '/prodFinishedPduct/list',
  search: '/prodFinishedPduct/list',
  create: '/prodFinishedPduct/save',
  edit: '/prodFinishedPduct/save',
  detail: '/prodFinishedPduct/detail',
  delete: '/prodFinishedPduct/remove',
  delSlaveData: '/prodFinishedPduct/removeLend',
  saleOrder: '/prodFinishedPduct/saleList',
  audit: '/prodFinishedPduct/examine',
  invalid: '/prodFinishedPduct/canceled',
  // summary: '/prodFinishedPduct/pageOutInSummary',
}

export const produceProcedureRfidCardUrl = {
  list: '/rfidCard/list',
  search: '/rfidCard/list',
  create: '/rfidCard/edit',
  edit: '/rfidCard/edit',
  detail: '/rfidCard/detail',
  delMasData: '/rfidCard/batchDelate',
  updateStatus: '/rfidCard/update-state',
}

export const outsourceInBoundOutBoundUrl = {
  list: '/report/product_in_out_list',
  search: '/report/product_in_out_list',
}

export const outsourceOrderOutBoundUrl = {
  list: '/osreport/osOrderOutCheck',
  search: '/osreport/osOrderOutCheck',
}

export const outsourceOrderInBoundUrl = {
  list: '/osreport/osOrderInCheck',
  search: '/osreport/osOrderInCheck',
}

export const outsourceOutBoundUrl = {
  list: '/osout/list',
  search: '/osout/list',
  create: '/osout/save',
  edit: '/osout/save',
  detail: '/osout/detail',
  delete: '/osout/remove',
  delSlaveData: '/osout/removeOsOutDtl',
  produceTaskBills: '/osout/taskDtlList',
  audit: '/osout/examineOsOut',
  invalid: '/osout/canceled',
  issuedCardBills: '/osout/cardList',
  outsourceOrder: '/osout/osOrderList',
  outsourceOutboundRecord: '/osout/osOutList',
  summary: '/osout/pageOutInSummary',
  getByBarcode: '/osout/osScan',
  outsourceOutboundDtl: '/osout/rewindDetail',
  outsourceOrderColor: '/osout/osOrderColorList',
  barCodeSubmit: '/osout/barCodeSubmit',
}

export const produceWeavingProcessPriceUrl = {
  list: '/processPrice/list',
  search: '/processPrice/list',
  create: '/processPrice/edit',
  edit: '/processPrice/edit',
  detail: '/processPrice/detail',
  delMasData: '/processPrice/batchDelate',
  produceTaskBills: '/processPrice/prodTaskList',
  audit: '/processPrice/examine',
  invalid: '/processPrice/canceled',
  getProgramList: '/priceChange/procedureList',
}

export const produceWeavingProcessPriceAdjustmentUrl = {
  list: '/priceChange/list',
  search: '/priceChange/list',
  create: '/priceChange/edit',
  edit: '/priceChange/edit',
  detail: '/priceChange/detail',
  delMasData: '/priceChange/remove',
  audit: '/priceChange/examine',
  invalid: '/priceChange/canceled',
}

export const outsourceProcessingPriceUrl = {
  list: '/osProcessingPrice/list',
  search: '/osProcessingPrice/list',
  create: '/osProcessingPrice/save',
  edit: '/osProcessingPrice/save',
  detail: '/osProcessingPrice/detail',
  delete: '/osProcessingPrice/remove',
  delSlaveData: '/osProcessingPrice/deleteChannel',
  audit: '/osProcessingPrice/examineosProcessingPrice',
  invalid: '/osProcessingPrice/canceled',
  summary: '/osProcessingPrice/pageOsProcessSummary',
}

export const outsourceInBoundUrl = {
  list: '/osin/list',
  search: '/osin/list',
  create: '/osin/save',
  edit: '/osin/save',
  detail: '/osin/detail',
  delete: '/osin/remove',
  delSlaveData: '/osin/removeOsInDtl',
  outsourceOutboundDtls: '/osin/osOutList',
  outsourceInBoundRecord: '/osin/osInList',
  outsourceInBoundDtl: '/osin/rewindDetail',
  outsourceIncomingMaterialOutboundDtl: '/osin/fabricationOutList',
  produceTaskBills: '/osin/taskDtlList',
  outsourceOrder: '/osin/osOrderList',
  audit: '/osin/examineOsIn',
  getByBarcode: '',
  invalid: '/osin/canceled',
  summary: '/osin/pageOsInSummary',
  printData: '/osin/printDispatchWork',
}

export const outsourceInBoundMaterialUrl = {
  list: '/osmaterialin/list',
  search: '/osmaterialin/list',
  create: '/osmaterialin/save',
  edit: '/osmaterialin/save',
  detail: '/osmaterialin/detail',
  delete: '/osmaterialin/remove',
  delSlaveData: '/osmaterialin/removeLend',
  audit: '/osmaterialin/examine',
  invalid: '/osmaterialin/canceled',
  summary: '/osmaterialin/pageMaterInSummary',
}

export const outsourceOutBoundMaterialUrl = {
  list: '/osmaterialout/list',
  search: '/osmaterialout/list',
  create: '/osmaterialout/save',
  edit: '/osmaterialout/save',
  detail: '/osmaterialout/detail',
  delete: '/osmaterialout/remove',
  delSlaveData: '/osmaterialout/removeLend',
  audit: '/osmaterialout/examine',
  invalid: '/osmaterialout/canceled',
  summary: '/osmaterialout/pageMaterOutSummary',
}

export const propertyCategoryUrl = {
  list: '/assetCate/list',
  search: '/assetCate/list',
  create: '/assetCate/save',
  edit: '/assetCate/save',
  detail: '/assetCate/detail',
  updateStatus: '/assetCate/update-state',
  delete: '/assetCate/remove',
}

export const propertyUsageUrl = {
  list: '/assetUsage/list',
  search: '/assetUsage/list',
  create: '/assetUsage/save',
  edit: '/assetUsage/save',
  detail: '/assetUsage/detail',
  updateStatus: '/assetUsage/update-state',
  delete: '/assetUsage/remove',
}
export const propertyWareHousingRegisterUrl = {
  list: '/assetInvRegister/list',
  search: '/assetInvRegister/list',
  create: '/assetInvRegister/save',
  edit: '/assetInvRegister/save',
  detail: '/assetInvRegister/detail',
  delete: '/assetInvRegister/remove',
  audit: '/assetInvRegister/audit',
  invalidMasData: '/assetInvRegister/canceled',
  delSlaveData: '/assetInvRegister/removeSubtable',
}

export const propertyCardUrl = {
  list: '/assetCard/list',
  search: '/assetCard/list',
  create: '/assetCard/save',
  edit: '/assetCard/save',
  detail: '/assetCard/detail',
  audit: '/assetCard/examineAssetCard',
  updateStatus: '/assetCard/update-state',
  delete: '/assetCard/remove',
  downloadTemplate: '/assetCard/importAssetCardTemplate',
  importFromFile: '/assetCard/importAssetCardData',
  exportByCondition: '/assetCard/AssetCardExport',
  uploadImg: '/assetCard/uploadImg',
  createQrCode: '/assetCard/createQr',
}

export const propertyDepartmentUrl = {
  list: '/assetDept/list',
  search: '/assetDept/list',
  create: '/assetDept/save',
  edit: '/assetDept/save',
  detail: '/assetDept/detail',
  updateStatus: '/assetDept/update-state',
  delete: '/assetDept/remove',
}

export const propertyReceiveUrl = {
  list: '/assetAcceptApproval/list',
  search: '/assetAcceptApproval/list',
  create: '/assetAcceptApproval/save',
  edit: '/assetAcceptApproval/save',
  detail: '/assetAcceptApproval/detail',
  delete: '/assetAcceptApproval/remove',
  audit: '/assetAcceptApproval/examineApproval',
  invalid: '/assetAcceptApproval/canceled',
  delSlaveData: '/assetAcceptApproval/removeApprovalDtl',
}

export const propertyBorrowUrl = {
  list: '/AssetLend/list',
  search: '/AssetLend/list',
  create: '/AssetLend/save',
  edit: '/AssetLend/save',
  detail: '/AssetLend/detail',
  delete: '/AssetLend/remove',
  audit: '/AssetLend/examineApproval',
  invalid: '/AssetLend/canceled',
}

export const propertyInternalDeployUrl = {
  list: '/AssetInternalDeploy/list',
  search: '/AssetInternalDeploy/list',
  create: '/AssetInternalDeploy/save',
  edit: '/AssetInternalDeploy/save',
  detail: '/AssetInternalDeploy/detail',
  delete: '/AssetInternalDeploy/remove',
  audit: '/AssetInternalDeploy/examineApproval',
  invalid: '/AssetInternalDeploy/canceled',
}

export const propertyMaintainRecordUrl = {
  list: '/AssetMaintenanceRecordsDeploy/list',
  search: '/AssetMaintenanceRecordsDeploy/list',
  create: '/AssetMaintenanceRecordsDeploy/save',
  edit: '/AssetMaintenanceRecordsDeploy/save',
  detail: '/AssetMaintenanceRecordsDeploy/detail',
  delete: '/AssetMaintenanceRecordsDeploy/remove',
  audit: '/AssetMaintenanceRecordsDeploy/examineApproval',
  invalid: '/AssetMaintenanceRecordsDeploy/canceled',
}

export const propertyScrapeUrl = {
  list: '/AssetScrappedRecordsDeploy/list',
  search: '/AssetScrappedRecordsDeploy/list',
  create: '/AssetScrappedRecordsDeploy/save',
  edit: '/AssetScrappedRecordsDeploy/save',
  detail: '/AssetScrappedRecordsDeploy/detail',
  delete: '/AssetScrappedRecordsDeploy/remove',
  audit: '/AssetScrappedRecordsDeploy/examineApproval',
  invalid: '/AssetScrappedRecordsDeploy/canceled',
}

export const propertyPollingRecordUrl = {
  list: '/AssetInspectsRecordsDeploy/list',
  search: '/AssetInspectsRecordsDeploy/list',
  create: '/AssetInspectsRecordsDeploy/save',
  edit: '/AssetInspectsRecordsDeploy/save',
  detail: '/AssetInspectsRecordsDeploy/detail',
  delete: '/AssetInspectsRecordsDeploy/remove',
}

export const produceOrderWithItemUrl = {
  list: '/prodOrder/selectOrderDtlItem',
  search: '/prodOrder/selectOrderDtlItem',
}

export const baseCurrencyUrl = {
  list: '/currency/list',
  search: '/currency/list',
  create: '/currency/add',
  edit: '/currency/edit',
  updateStatus: '/currency/updateCurrency',
  delete: '/currency/remove',
}

export const qualityFlawTypeUrl = {
  list: '/grp/list',
  search: '/grp/list',
  create: '/grp/edit',
  edit: '/grp/edit',
  updateStatus: '/grp/updateStatus',
  delMasData: '/grp/remove',
}

export const baseCupSizeUrl = {
  list: '/cupCode/list',
  search: '/cupCode/list',
  create: '/cupCode/edit',
  edit: '/cupCode/edit',
  delete: '/cupCode/remove',
}

export const componentsSettingUrl = {
  list: '/componentSet/list',
  search: '/componentSet/list',
  create: '/componentSet/edit',
  edit: '/componentSet/edit',
}

export const proofingMasterComparisonUrl = {
  list: '/proofMaker/comparisonPageList',
  search: '/proofMaker/comparisonPageList',
  create: '/proofMaker/saveComparisonTable',
  edit: '/proofMaker/saveComparisonTable',
  detail: '/proofMaker/findComparisonTableDetail',
  updateStatus: '/proofMaker/updateProofStatus',
  getApplyItemList: '/proofMaker/SelectApplyItemToComparisonTable',
  template: '/proofMaker/importProofMakerTemplate',
  import: '/proofMaker/importData',
  export: '/proofMaker/export',
}

export const machineRegionUrl = {
  list: '/machineRegion/list',
  search: '/machineRegion/list',
  create: '/machineRegion/edit',
  edit: '/machineRegion/edit',
  updateStatus: '/machineRegion/updateStatus',
  delete: '/machineRegion/batchDelate',
}

export const assignedCenterUrl = {
  list: '/assigneCenter/list',
  search: '/assigneCenter/list',
  create: '/assigneCenter/edit',
  edit: '/assigneCenter/edit',
  updateStatus: '/assigneCenter/updateStatus',
  delete: '/assigneCenter/batchDelete',
}

export const systemOrderThrowingUrl = {
  list: '/orderThr/list',
  search: '/orderThr/list',
  create: '/orderThr/edit',
  edit: '/orderThr/edit',
  delMasData: '/orderThr/batchDelate',
}

export const systemHelpManualUrl = {
  list: '/manual/list',
  search: '/manual/list',
  create: '/manual/edit',
  edit: '/manual/edit',
  detail: '/manual/detail',
  getByMenuId: '/manual/getManualBymenuId',
}

export const systemSupplementaryThrowingUrl = {
  list: '/suppleThr/list',
  search: '/suppleThr/list',
  create: '/suppleThr/edit',
  edit: '/suppleThr/edit',
  delMasData: '/suppleThr/batchDelate',
}

export const auxiliaryTerminalDeviceUrl = {
  list: '/terminalDevice/list',
  search: '/terminalDevice/list',
  create: '/terminalDevice/save',
  edit: '/terminalDevice/save',
  detail: '/terminalDevice/detail',
  updateStatus: '/terminalDevice/update-state',
  checkNameUnique: '/terminalDevice/checkNameUnique',
  checkCodeUnique: '/terminalDevice/checkCodeUnique',
  delMasData: '/terminalDevice/remove',
  template: '/terminalDevice/importDeviceTemplate',
  import: '/terminalDevice/importDeviceData',
  export: '/terminalDevice/export',
}

export const auxiliaryMachineSizeUrl = {
  list: '/machine/size-list',
  search: '/machine/size-list',
  create: '/machine/size-edit',
  edit: '/machine/size-edit',
  updateStatus: '/machine/size-update-state',
}

export const auxiliaryMachineTypeUrl = {
  list: '/machineType/list',
  search: '/machineType/list',
  create: '/machineType/save',
  detail: '/machineType/detail',
  edit: '/machineType/save',
  delMasData: '/machineType/remove',
  updateStatus: '/machineType/update-state',
  checkNameUnique: '/machineType/checkNameUnique',
  checkCodeUnique: '/machineType/checkCodeUnique',
}

export const correspondentManagementUrl = {
  list: '/custom/list',
  detail: '/custom/detail',
  search: '/custom/list',
  create: '/custom/edit',
  edit: '/custom/edit',
  delMasData: '/custom/delMasData',
  updateStatus: '/custom/update-state',
  type: '/custom/type',
  currency: '/base/currency',
  supplierTemplate: '/custom/importCustomTemplate',
  supplierExport: '/custom/export',
  supplierImport: '/custom/importCustomData',
  customerTemplate: '/custom/importCusTemplate',
  customerExport: '/custom/exportCus',
  customerImport: '/custom/importCusData',
  scheduList: '/custom/scheduList',
}

export const basePositionUrl = {
  list: '/post/list',
  detail: '/post/detail',
  search: '/post/list',
  create: '/post/save',
  edit: '/post/save',
  updateStatus: '/post/update-state',
  delMasData: '/post/remove',
  checkNameUnique: '/post/checkNameUnique',
  checkCodeUnique: '/post/checkCodeUnique',
}

export const outsourceIncomingMaterialProcessingTypeUrl = {
  list: '/osIncomingFabricationType/list',
  search: '/osIncomingFabricationType/list',
  detail: '/osIncomingFabricationType/detail',
  create: '/osIncomingFabricationType/save',
  edit: '/osIncomingFabricationType/save',
  updateStatus: '/osIncomingFabricationType/update-state',
  delMasData: '/osIncomingFabricationType/remove',
}

export const humanNationUrl = {
  list: '/nation/list',
  detail: '/nation/detail',
  search: '/nation/list',
  create: '/nation/save',
  edit: '/nation/save',
  updateStatus: '/nation/update-state',
  delMasData: '/nation/remove',
  checkNameUnique: '/nation/checkNameUnique',
  checkCodeUnique: '/nation/checkCodeUnique',
}

export const humanEducationUrl = {
  list: '/edubackground/list',
  detail: '/edubackground/detail',
  search: '/edubackground/list',
  create: '/edubackground/save',
  edit: '/edubackground/save',
  updateStatus: '/edubackground/update-state',
  delMasData: '/edubackground/remove',
  checkNameUnique: '/edubackground/checkNameUnique',
  checkCodeUnique: '/edubackground/checkCodeUnique',
}

export const auxiliaryWorkGroupUrl = {
  list: '/prodteam/list',
  detail: '/prodteam/detail',
  search: '/prodteam/list',
  create: '/prodteam/save',
  edit: '/prodteam/save',
  updateStatus: '/prodteam/update-state',
  delMasData: '/prodteam/remove',
  checkNameUnique: '/prodteam/checkNameUnique',
  checkCodeUnique: '/prodteam/checkCodeUnique',
}

export const auxiliaryStitchNumberUrl = {
  list: '/stitchNumber/list',
  detail: '/stitchNumber/detail',
  search: '/stitchNumber/list',
  create: '/stitchNumber/save',
  edit: '/stitchNumber/save',
  updateStatus: '/stitchNumber/update-state',
  delMasData: '/stitchNumber/remove',
  checkNameUnique: '/stitchNumber/checkNameUnique',
  checkCodeUnique: '/stitchNumber/checkCodeUnique',
  import: '/stitchNumber/importStitchData',
  export: '/stitchNumber/export',
  template: '/stitchNumber/importStitchTemplate',
}

// export const produceSchedulingUrl = {
//   list: '/prodTask/taskList',
//   search: '/prodTask/taskList',
//   generateData: '/prodTask/taskCreateData',
// }

export const machineSchedulingUrl = {
  list: '/weavMachine/weavingMachineList',
  search: '/weavMachine/weavingMachineList',
  create: '/prodTask/saveWeav',
  edit: '/prodTask/saveWeav',
  detail: '/machineSchedule/scheduleDetail',
  delMasData: '/weavMachine/delete',
  audit: '/weavMachine/batchAudit',
  printRecord: '/prodTask/printScheduleInfo',
  produceSchedulingDtls: '/meavSchedule/taskDetailList',
  callProdschedulingList: '/meavSchedule/callProdschedulingList',
  callProdschedulingSizeCrossList: '/meavSchedule/callCrossProdschedulingList',
  callWeavingMachineSchedule: '/meavSchedule/callWeavingMachineSchedule',
  editHistory: '/macHistory/list',
  editDetail: '/weavMachine/detail',
  getPrintData: '/weavMachine/weavingMcBatchPrint',
}

export const proofingMachineSchedulingPlanUrl = {
  list: '/proofWvMachine/weavingMachineList',
  search: '/proofWvMachine/weavingMachineList',
  create: '/proofWvMachine/saveWeav',
  edit: '/proofWvMachine/saveWeav',
  detail: '/proofWvMachine/scheduleDetail',
  delMasData: '/proofWvMachine/delete',
  audit: '/proofWvMachine/batchAudit',
  printRecord: '/proofWvMachine/printScheduleInfo',
  produceSchedulingDtls: '/proofWvMachine/taskDetailList',
  callProdschedulingList: '/proofWvMachine/callProdschedulingList',
  editHistory: '/proofWvMachine/list',
  editDetail: '/proofWvMachine/detail',
}

export const produceSchedulingAdjustmentUrl = {
  list: '/adjust/list',
  search: '/adjust/list',
  create: '/adjust/edit',
  edit: '/adjust/edit',
  detail: '/adjust/detail',
  delMasData: '/adjust/remove',
  audit: '/adjust/examine',
  callProduceSchedulingProduction: '/adjust/schedulingList',
}

export const produceScheduleReceiveMaterialUrl = {
  list: '/pickupPlan/list',
  search: '/pickupPlan/list',
  create: '/pickupPlan/save',
  edit: '/pickupPlan/save',
  detail: '/pickupPlan/detail',
  delMasData: '/pickupPlan/remove',
  audit: '/pickupPlan/examine',
  invalid: '/pickupPlan/canceled',
}

export const produceScheduleMaterialRequireConfirmUrl = {
  list: '/materialRequireConfir/list',
  search: '/materialRequireConfir/list',
  create: '/materialRequireConfir/save',
  edit: '/materialRequireConfir/save',
  detail: '/materialRequireConfir/detail',
  delMasData: '/materialRequireConfir/remove',
  audit: '/materialRequireConfir/examine',
  invalid: '/materialRequireConfir/canceled',
}

export const produceScheduleDyeUrl = {
  list: '/dyePlan/list',
  search: '/dyePlan/list',
  create: '/dyePlan/save',
  edit: '/dyePlan/save',
  detail: '/dyePlan/detail',
  delMasData: '/dyePlan/remove',
  audit: '/dyePlan/examine',
  invalid: '/dyePlan/canceled',
}

export const sysGlobalSettingUrl = {
  create: '/doc-config/add',
  edit: '/doc-config/add',
  list: '/doc-config/list',
}

export const sysDocPrefixUrl = {
  list: '/docPrefix/list',
  search: '/docPrefix/list',
  create: '/docPrefix/save',
  edit: '/docPrefix/save',
  detail: '/docPrefix/detail',
  delMasData: '/docPrefix/remove',
  delSlaveData: '/docPrefix/removeLend',
  audit: '/docPrefix/examineOsOut',
  invalidMasData: '/docPrefix/canceled',
}

export const prodSupplementaryOrderUrl = {
  list: '/supplementaryOrder/list',
  search: '/supplementaryOrder/list',
  create: '/supplementaryOrder/save',
  edit: '/supplementaryOrder/save',
  detail: '/supplementaryOrder/detail',
  delMasData: '/supplementaryOrder/remove',
  produceTaskBills: '/supplementaryOrder/taskDtlList',
  audit: '/supplementaryOrder/examine',
  invalidMasData: '/supplementaryOrder/canceled',
}

export const produceSchedulingUrl = {
  list: '/meavSchedule/list',
  search: '/meavSchedule/list',
  create: '/meavSchedule/save',
  edit: '/meavSchedule/save',
  detail: '/meavSchedule/detail',
  delMasData: '/meavSchedule/remove',
  delSlaveData: '/meavSchedule/removeLend',
  audit: '/meavSchedule/examine',
  invalidMasData: '/meavSchedule/canceled',
  produceTaskBills: '/meavSchedule/taskDtlList',
}

export const produceSchedulingProductionUrl = {
  list: '/prodSchedule/list',
  search: '/prodSchedule/list',
  create: '/prodSchedule/save',
  edit: '/prodSchedule/save',
  detail: '/prodSchedule/detail',
  delMasData: '/prodSchedule/remove',
  delSlaveData: '/prodSchedule/removeLend',
  audit: '/prodSchedule/examine',
  invalidMasData: '/prodSchedule/canceled',
  produceTaskBills: '/prodSchedule/selectProdScheduDtl',
  saveExamine: '/prodSchedule/saveExamine',
}

export const humanEmployeeUrl = {
  list: '/employee/list',
  detail: '/employee/detail',
  search: '/employee/list',
  create: '/employee/save',
  edit: '/employee/save',
  updateStatus: '/employee/update-state',
  delMasData: '/employee/remove',
  checkNameUnique: '/employee/checkNameUnique',
  checkCodeUnique: '/employee/checkCodeUnique',
  downloadTemplate: '/employee/importEmployee',
  exportByCondition: '/employee/employeeExport',
  importFromFile: '/employee/importEmployeeData',
}

export const baseWarehouseUrl = {
  list: '/wh/list',
  detail: '/wh/detail',
  search: '/wh/list',
  create: '/wh/save',
  edit: '/wh/save',
  updateStatus: '/wh/update-state',
  delMasData: '/wh/remove',
  checkNameUnique: '/wh/checkNameUnique',
  checkCodeUnique: '/wh/checkCodeUnique',
}

export const warehouseLocationTypeUrl = {
  list: '/whLctype/list',
  detail: '/whLctype/detail',
  search: '/whLctype/list',
  create: '/whLctype/save',
  edit: '/whLctype/save',
  updateStatus: '/whLctype/update-state',
  delMasData: '/whLctype/remove',
  checkNameUnique: '/whLctype/checkNameUnique',
  checkCodeUnique: '/whLctype/checkCodeUnique',
}

export const warehouseLocationUrl = {
  list: '/whLocation/list',
  detail: '/whLocation/detail',
  search: '/whLocation/list',
  create: '/whLocation/save',
  edit: '/whLocation/save',
  updateStatus: '/whLocation/update-state',
  delMasData: '/whLocation/remove',
  checkNameUnique: '/whLocation/checkNameUnique',
  checkCodeUnique: '/whLocation/checkCodeUnique',
}

export const warehouseBoundTypeUrl = {
  list: '/whOutinType/list',
  detail: '/whOutinType/detail',
  search: '/whOutinType/list',
  create: '/whOutinType/save',
  edit: '/whOutinType/save',
  updateStatus: '/whOutinType/update-state',
  delMasData: '/whOutinType/remove',
  checkNameUnique: '/whOutinType/checkNameUnique',
  checkCodeUnique: '/whOutinType/checkCodeUnique',
}

export const orderSaleUrl = {
  list: '/saleOrder/list',
  search: '/saleOrder/list',
  mainSave: '/saleOrder/mainSave',
  save: '/saleOrder/save',
  delSlave: '/saleOrder/delSlave',
  delMas: '/saleOrder/delMas',
  audit: '/saleOrder/audit',
  detail: '/saleOrder/detail',
  itemDetail: '/saleOrder/getDetailByIdItemId',
  setNullify: '/saleOrder/setNullify',
  queryOrderList: '/saleOrder/queryList',
  queryProofingApplyList: '/proofingApply/queryList',
  getCurrDate: '/system/getCurrDate',
  recordList: '/saleOrder/findBillApprovalRecord',
  bomDetail: '/saleOrder/selectMaterialBomDetail',
  genWeavingRatio: '/saleOrder/genWeavingratio',
  getSubsidiaryPrintData: '/saleOrder/excipientBomList',
  getDtlDetailWithBomByItem: '/saleOrder/getDtlDetailWithBomByItem',
  findMftWeavingratios: '/saleOrder/findMftWeavingratios',
  findMftWeavingratiosDetail: '/saleOrder/findMftWeavingratiosDetail',
  genMft: '/saleOrder/genMft',
  selectMftDetail: '/saleOrder/selectMftDetail',
  selectMftSizeCrossDetail: '/saleOrder/selectMftSizeCrossDetail',
  selectMftListSizeCrossDetail: '/saleOrder/selectMftListSizeCrossDetail',
  delMutf: '/saleOrder/delMutf',
  mftingFindWeavingratios: '/saleOrder/mfting-findWeavingratios',
  mftingFindWeavingratiosDetail: '/saleOrder/mfting-findWeavingratiosDetail',
  mftingGenMft: '/saleOrder/mfting-genMft',
  mftingSelectDetail: '/saleOrder/mfting-selectDetail',
  mftingSelectSizeCrossDetail: '/saleOrder/mfting-selectSizeCrossDetail',
  mftingSelectListSizeCrossDetail:
    '/saleOrder/mfting-SelectListSizeCrossDetail',
  mftingDelMutf: '/saleOrder/mfting-delMutf',
  muftingPrgCopy: '/saleOrder/muftingPrgCopy',
  selectLogoutWeight: '/saleOrder/materialsUsage-selectLogoutWeight',
  selectNeedMateSizeCrossDetail:
    '/saleOrder/materialDosageSelectNeedMateSizeCrossDetail',
  materialDosageGenData: '/saleOrder/materialDosageGenData',
  materialDosageSelectSizeCrossDetail:
    '/saleOrder/materialDosageSelectSizeCrossDetail',
  selectSizeListByMasIdItem: '/saleOrder/selectSizeListByMasIdItem',
  selectColorListByMasIdItem: '/saleOrder/selectColorListByMasIdItem',
  excipientGenData: '/saleOrder/excipientGenData',
  excipientBomSelectSizeCrossDetail:
    '/saleOrder/excipientBomSelectSizeCrossDetail',
  packagingGenData: '/saleOrder/packagingGenData',
  packagingBomSelectSizeCrossDetail:
    '/saleOrder/packagingBomSelectSizeCrossDetail',
  weavingRatioRemove: '/saleOrder/weavingRatioRemove',
  materialsUsageRemove: '/saleOrder/materialsUsageRemove',
  saleOrderProcessList: '/saleOrder/saleOrderProcessList',
  excipientRemove: '/saleOrder/excipientRemove',
  packagingRemove: '/saleOrder/packagingRemove',
  selectSalePartsDye: '/saleOrder/selectSalePartsDye',
  genCopySaleOrder: '/saleOrder/genCopySaleOrder',
  copyCompMas: '/saleOrder/copyCompMas',
  copyCompDtl: '/saleOrder/copyCompDtl',
  copyComment: '/saleOrder/copyComment',
  getPrintDataOfBigCargoAndSample: '/saleOrder/saleOrderPrint',
  selectSaleParts: '/saleOrder/selectSaleParts',
  selectSaleOrderItemIfo: '/saleOrder/selectSaleOrderItemIfo',
  removeItem: '/saleOrder/removeItem',
  bomList: '/saleOrder/bomList',
  genCopyMaterailBom: '/saleOrder/genCopyMaterailBom',
}

export const orderPaymentUrl = {
  list: '/payMethod/list',
  search: '/payMethod/list',
  create: '/payMethod/save',
  edit: '/payMethod/save',
  delMasData: '/payMethod/remove',
  checkCodeUnique: '/payMethod/checkCodeUnique',
  checkNameUnique: '/payMethod/checkNameUnique',
  detail: '/payMethod/detail',
  updateStatus: '/payMethod/update-state',
}

export const orderTypeUrl = {
  list: '/orderType/list',
  search: '/orderType/list',
  create: '/orderType/save',
  edit: '/orderType/save',
  delMasData: '/orderType/remove',
  checkCodeUnique: '/orderType/checkCodeUnique',
  checkNameUnique: '/orderType/checkNameUnique',
  detail: '/orderType/detail',
  updateStatus: '/orderType/update-state',
}

export const baseTechnicalExpertiseUrl = {
  list: '/expertise/list',
  search: '/expertise/list',
  create: '/expertise/edit',
  edit: '/expertise/edit',
  delMasData: '/expertise/remove',
  detail: '/expertise/detail',
  updateStatus: '/expertise/updateStatus',
}

export const baseEmpExpertiseUrl = {
  list: '/empExpertise/list',
  search: '/empExpertise/list',
  create: '/empExpertise/edit',
  edit: '/empExpertise/edit',
  delMasData: '/empExpertise/remove',
  detail: '/empExpertise/detail',
  // updateStatus: '/empExpertise/updateStatus',
}

export const sysApprovalUrl = {
  list: '/sysApproval/list',
  search: '/sysApproval/list',
  create: '/sysApproval/save',
  edit: '/sysApproval/save',
  delMasData: '/sysApproval/delMas',
  delSlaveData: '/sysApproval/delSlave',
  delSlaveStep: '/sysApproval/delStepDv',
  detail: '/sysApproval/detail',
  saveStep: '/sysApproval/stepEdit',
  updateStatus: '/sysApproval/update-state',
  findDefaultApprovalUser: '/sysApproval/findAssignerUserInfo',
  getBillApprovalProcess: '/sysApproval/getBillApprovalProcess',
  findBillApprovalRecord: '/sysApproval/findApprovalRecordData',
  findDefaultAssigner: '/sysApproval/findDefaultReferrer',
}

export const systemLoggingUrl = {
  list: '/log/list',
}

export const systemLoginLogUrl = {
  list: '/logList',
}

export const systemDateUrl = {
  date: '/system/getCurrDate',
}

export const systemItemTypeUrl = {
  list: '/system/getItemType',
}

export const billConfigUrl = {
  save: '/billConfig/save',
  detail: '/billConfig/selectOne',
}

export const proofingBomUrl = {
  list: '/proofingBom/list',
  search: '/proofingBom/list',
  create: '/proofingBom/save',
  edit: '/proofingBom/save',
  detail: '/proofingBom/detail',
  delMasData: '/proofingBom/delMasData',
  delSlaveData: '/proofingBom/delSlaveData',
  audit: '/proofingBom/audit',
  saveWeavingRatio: '/proofingBom/sizeCrosswiseSave',
  deleteWeavingRatio: '/proofingBom/delWeavingRatioBySelRows',
  getWeavingRatioByPartsRow: '/proofingBom/getWeavingRatioByPartId',
  getUnSavedParts: '/proofingBom/getUnInputParts',
  getApplyDtlWithSizes: '/proofingBom/getApplyDtlWithSizeCrosswise',
  refreshWeavingRatioParts: '/proofingBom/refreshWeavingRatio',
  getMaterialBomUsage: '/proofingBom/findWeavingRatioWithMaterialBom',
  getMaterialBomRatio: '/proofingBom/genMaterialBomRatio',
  getRatioEdit: '/proofingBom/ratioEdit',
  saveRatioEdit: '/proofingBom/ratioMaterialSave',
  findMaterialDatas: '/proofingBom/findMaterialDatas',
  findCrossRatioDatas: '/proofingBom/findCrossRatioDatas',
  selectMaterialBomDetail: '/proofingBom/selectMaterialBomDetail',
  findSaleDtlLst: '/proofingBom/findSaleDtlLst',
  // 审核相关URL
  recordList: '/proofingBom/findBillApprovalRecord',
  placeTask: '/proofingBom/placeTask',
  reverseTask: '/proofingBom/reverseTask',
  invalidMasData: '/proofingBom/invalidMasData',
  // 前道打样复制相关URL
  proofDialog: '/proofingBom/proofDialog',
  proofCopy: '/proofingBom/proofCopy',
}

export const proofingBomSubsidiaryUrl = {
  list: '/proofingExcipientBom/list',
  search: '/proofingExcipientBom/list',
  create: '/proofingExcipientBom/save',
  edit: '/proofingExcipientBom/save',
  detail: '/proofingExcipientBom/detail',
  delMasData: '/proofingExcipientBom/delMas',
  delSlaveData: '/proofingExcipientBom/delSlave',
  audit: '/proofingExcipientBom/audit',
  getDtlSizes: '/proofingExcipientBom/selectSizeByMasId',
  getDtlColors: '/proofingExcipientBom/selectColorByMasId',
  // 审核相关URL
  recordList: '/proofingExcipientBom/findBillApprovalRecord',
  placeTask: '/proofingExcipientBom/placeTask',
  reverseTask: '/proofingExcipientBom/reverseTask',
  invalidMasData: '/proofingExcipientBom/invalidMasData',
  selectColorListByMasIdItem:
    '/proofingExcipientBom/selectColorListByMasIdItem',
}

export const proofingBomPackUrl = {
  list: '/proofingPackagingBom/list',
  search: '/proofingPackagingBom/list',
  create: '/proofingPackagingBom/save',
  edit: '/proofingPackagingBom/save',
  detail: '/proofingPackagingBom/detail',
  delMasData: '/proofingPackagingBom/delMas',
  delSlaveData: '/proofingPackagingBom/delSlave',
  audit: '/proofingPackagingBom/audit',
  // 审核相关URL
  recordList: '/proofingPackagingBom/findBillApprovalRecord',
  placeTask: '/proofingPackagingBom/placeTask',
  reverseTask: '/proofingPackagingBom/reverseTask',
  invalidMasData: '/proofingPackagingBom/invalidMasData',
  selectColorListByMasIdItem:
    '/proofingPackagingBom/selectColorListByMasIdItem',
}

export const warehouseStockInitialUrl = {
  list: '/assetin/list',
  search: '/assetin/list',
  create: '/assetin/save',
  edit: '/assetin/save',
  detail: '/assetin/detail',
  delMasData: '/assetin/remove',
  delSlaveData: '/assetin/removeSubtable',
  audit: '/assetin/examine',
  invalid: '/assetin/canceled',
}

export const userMenuSettingUrl = {
  list: '/quick_menu/list',
  save: '/quick_menu/save',
  delMasData: '/quick_menu/delete',
}

export const systemNotificationUrl = {
  list: '/notice/list',
  search: '/notice/list',
  create: '/notice/save',
  edit: '/notice/save',
  detail: '/notice/detail',
  updateStatus: '/notice/update-state',
  findUnreadNotification: '/notice/unreadNoticeList',
}

export const roomTypeUrl = {
  list: '/roomType/list',
  search: '/roomType/list',
  create: '/roomType/edit',
  edit: '/roomType/edit',
  detail: '/roomType/detail',
  delete: '/roomType/remove',
  updateStatus: '/roomType/updateStatus',
}

export const roomFloorUrl = {
  list: '/building/list',
  search: '/building/list',
  create: '/building/edit',
  edit: '/building/edit',
  detail: '/building/detail',
  delete: '/building/remove',
  updateStatus: '/building/updateStatus',
  template: '/building/importTemplate',
  import: '/building/importData',
  export: '/building/export',
}

export const roomCheckInUrl = {
  list: '/checkin/list',
  search: '/checkin/list',
  create: '/checkin/edit',
  edit: '/checkin/edit',
  detail: '/checkin/detail',
  delete: '/checkin/remove',
  audit: '/checkin/audit',
  template: '/checkin/importTemplate',
  import: '/checkin/importData',
  export: '/checkin/export',
  depositList: '/checkin/depositReport',
}

export const roomCheckOutUrl = {
  list: '/checkout/list',
  search: '/checkout/list',
  create: '/checkout/edit',
  edit: '/checkout/edit',
  detail: '/checkout/detail',
  delete: '/checkout/remove',
  audit: '/checkout/audit',
}

export const roomExpenseUrl = {
  list: '/expense/list',
  search: '/expense/list',
  create: '/expense/edit',
  edit: '/expense/edit',
  detail: '/expense/detail',
  delete: '/expense/remove',
  audit: '/expense/audit',
}

export const roomSanitationUrl = {
  list: '/inspection/list',
  search: '/inspection/list',
  create: '/inspection/edit',
  edit: '/inspection/edit',
  detail: '/inspection/detail',
  delete: '/inspection/remove',
  audit: '/inspection/audit',
}

export const employeeResignationUrl = {
  list: '/resignation/list',
  search: '/resignation/list',
  create: '/resignation/edit',
  edit: '/resignation/edit',
  detail: '/resignation/detail',
  delete: '/resignation/remove',
  audit: '/resignation/audit',
  // updateStatus: '/checkin/updateStatus',
}

export const roomInfoUrl = {
  list: '/room/list',
  search: '/room/list',
  create: '/room/edit',
  edit: '/room/edit',
  detail: '/room/detail',
  delete: '/room/remove',
  updateStatus: '/room/updateStatus',
  template: '/room/importTemplate',
  import: '/room/importData',
  export: '/room/export',
  roomChart: '/room/roomDatabaseView',
}

export const proofingFrontEmissionUrl = {
  list: '/proofingDyeEmission/list',
  search: '/proofingDyeEmission/list',
  create: '/proofingDyeEmission/save',
  edit: '/proofingDyeEmission/save',
  saveSizeCrossMap: '/proofingDyeEmission/sizeCrossSave',
  detail: '/proofingDyeEmission/getWeavingPfYieldByBarCode',
  delMasData: '/proofingDyeEmission/delMas',
  audit: '/proofingDyeEmission/audit',
}

export const warehouseLocationDeployRecordUrl = {
  list: '/storelocationadjust/list',
  search: '/storelocationadjust/list',
  create: '/storelocationadjust/save',
  edit: '/storelocationadjust/save',
  delMasData: '/storelocationadjust/remove',
  originalLocation: '/storelocationadjust/detail',
}

export const warehouseLocationInBoundRecordUrl = {
  list: '/storelocationinbound/list',
  search: '/storelocationinbound/list',
  create: '/storelocationinbound/save',
  edit: '/storelocationinbound/save',
  delMasData: '/storelocationinbound/remove',
}

export const warehouseLocationOutBoundRecordUrl = {
  list: '/storelocationoutbound/list',
  search: '/storelocationoutbound/list',
  create: '/storelocationoutbound/save',
  edit: '/storelocationoutbound/save',
  delMasData: '/storelocationoutbound/remove',
  barcodeQty: '/storelocationoutbound/detail',
}

export const warehouseMaterialBarcodeUrl = {
  list: '/materialbarcode/list',
  search: '/materialbarcode/list',
  create: '/materialbarcode/save',
  edit: '/materialbarcode/save',
  delMasData: '/materialbarcode/remove',
}

export const warehouseMaterialBarcodeSourceUrl = {
  list: '/materialbarcode/up_list',
  search: '/materialbarcode/up_list',
}

export const billTypeUrl = {
  list: '/materialbarcode/documentList',
  search: '/materialbarcode/documentList',
}

export const propertyStockUrl = {
  list: '/report/asset_inventory_list',
  search: '/report/asset_inventory_list',
}

export const warehouseInboundComprehensiveSummaryUrl = {
  list: '/report/generalStockIn',
  search: '/report/generalStockIn',
}

export const warehouseOutboundComprehensiveSummaryUrl = {
  list: '/report/generalStockOut',
  search: '/report/generalStockOut',
}
export const purchaseInBoundRewindSummaryUrl = {
  list: '/report/storePurchReport',
  search: '/report/storePurchReport',
}

export const workshopPickupRewindSummaryUrl = {
  list: '/report/storeWorkshopPickupReport',
  search: '/report/storeWorkshopPickupReport',
}

export const sewingSchedulingIssuingSummaryUrl = {
  list: '/sewingScheduling/sewingSchedulingReport',
  search: '/sewingScheduling/sewingSchedulingReport',
}

export const produceSewingSchedulingCompletionUrl = {
  list: '/taskReport/processingCompletionList',
  search: '/taskReport/processingCompletionList',
}

export const weavingMachineSchedulingUrl = {
  list: '/weavMachine/weavingMachineNewList',
  search: '/weavMachine/weavingMachineNewList',
  getProduceMachineScheduling: '/machineSchedule/historyWeavingMachineSchedule',
}

export const proofingMachineSchedulingUrl = {
  list: '/proofMcSchedule/weavingMachineScheduleReport',
  search: '/proofMcSchedule/weavingMachineScheduleReport',
  getProduceMachineScheduling: '/proofMcSchedule/historyWeavingMachineSchedule',
  callProdschedulingList: '/proofWvMachine/callProdschedulingList',
  callProdschedulingDetail: '/proofWvMachine/callProdschedulingDetail',
}

export const produceStampIssueCardUrl = {
  list: '/printedPattern/list',
  search: '/printedPattern/list', // 使用list作为search
  create: '/printedPattern/edit', // 使用edit作为create
  edit: '/printedPattern/edit',
  detail: '/printedPattern/detail',
  audit: '/printedPattern/batchExamine',
  delMasData: '/printedPattern/batchDelate',
  prodTaskList: '/printedPattern/prodTaskList', // 使用prodTaskList获取条码信息
  printData: '/printedPattern/detail', // 使用detail作为printData
  issueCard: '/printedPattern/edit', // 使用edit作为issueCard
}

export const produceWeavingIssueCardUrl = {
  list: '/weavingIssuCard/list',
  search: '/weavingIssuCard/list', // 使用list作为search
  create: '/weavingIssuCard/edit', // 使用edit作为create
  edit: '/weavingIssuCard/edit',
  detail: '/weavingIssuCard/detail',
  audit: '/weavingIssuCard/batchExamine',
  delMasData: '/weavingIssuCard/batchDelate',
  schedulingProductionList: '/weavingIssuCard/schedulingList', // 调用计划排单
  printData: '/weavingIssuCard/detail', // 使用detail作为printData
  issueCard: '/weavingIssuCard/edit', // 使用edit作为issueCard
  weavingTaskList: '/weavingIssuCard/weavingTaskList', // 调用任务单
  getByBarcode: '/weavingIssuCard/scanWeavingBarcode', // 织造条码扫码
}

export const producePackagingCardIssuingUrl = {
  getByBarcode: '/sewingScheduling/osInScan',
  search: '/packingCard/list',
  list: '/packingCard/list',
  create: '/packingCard/edit',
  edit: '/packingCard/edit',
  detail: '/sewingScheduling/detail',
  audit: '/sewingScheduling/batchExamine',
  invalidMasData: '/sewingScheduling/canceled',
  delMasData: '/sewingScheduling/batchDelate',
  printData: '/sewingScheduling/printDressBarcode',
  getProduceTask: '/sewingScheduling/moveOrder',
}

export const baseMonthlySamplePayUrl = {
  search: '/samplePay/list',
  list: '/samplePay/list',
  create: '/samplePay/edit',
  edit: '/samplePay/edit',
  detail: '/samplePay/detail',
  audit: '/samplePay/examine',
  invalidMasData: '/samplePay/canceled',
  delMasData: '/samplePay/remove',
  summary: '/samplePay/report',
}

export const proofingProgressTrackingUrl = {
  search: '/proofingReport/transferSewingReport',
  list: '/proofingReport/transferSewingReport',
}

export const prodTaskSelectTaskListUrl = {
  search: '/prodTask/selectTaskList',
  list: '/prodTask/selectTaskList',
}

export const proofingBackActionRecordUrl = {
  search: '/proofingSewing/getPressHis',
  list: '/proofingSewing/getPressHis',
  create: '/proofingSewing/submitOprateData',
  edit: '/proofingSewing/submitOprateData',
}

export const systemCurrentDateUrl = {
  get: '/system/getCurrDate',
}
