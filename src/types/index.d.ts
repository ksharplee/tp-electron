/* eslint-disable @typescript-eslint/no-explicit-any */
import type { DropdownOption, MenuOption, MenuGroupOption, MenuDividerOption } from 'naive-ui'
import type { RowData } from 'naive-ui/es/data-table/src/interface'
import type { VNodeChild } from 'vue/runtime-core'

// 重新导出 VNodeChild 类型

declare global {
  // 产品物料属性标识类型
  type ItemAttriFlag =
    | 'parts' // 部件
    | 'color' // 颜色
    | 'size' // 尺码
    | 'style' // 花型
    | 'font' // 提字色
    | 'spef' // 规格
    | 'twist' // 捻向
    | 'batch' // 批次号
    | 'unit' // 单位
    | 'ven' // 供应商

  type PartialArrayFields<T> = {
    [P in keyof T]: T[P] extends Array<infer U> ? Array<Partial<U>> : T[P]
  }

  interface Option {
    label: string
    value: OptionValue
    disabled?: boolean
  }

  type StringOrNumber = string | number

  type KeyValuePair = { [property: string]: any }

  type ButtonType = 'default' | 'tertiary' | 'primary' | 'success' | 'info' | 'warning' | 'error'

  type TableDropdownOption = DropdownOption & {
    fun?: () => void
    isDisabled?: (rowData: RowData) => boolean
    tooltip?: string
  }

  interface SysApprovalRecord {
    id: string
    menuId: string
    billId: string
    billNo: string
    approvalId: string
    stepId: string
    chkModel: string
    overCheck: string
    unCheckFlag: string
    giveUpFlag: string
    submitBy: string
    submitByName: string
    submitDate: string
    checkBy: string
    checkByName: string
    checkDate: string
    stepName: string
    approvalResult: string
    approvalOpinion: string
    [property: string]: any
  }

  type PagedRequestQuery = {
    pageNum?: number
    pageSize?: number
    keyword?: string
    name?: string
    status?: string
    docStatus?: string
    sort?: string[]
    type?: number | string | string[]
    date?: string | FormattedValue
    isDefault?: string
    docFlag?: string // 0 入库 1 出库 2 全部
    categoryIds?: string[]
    companyId?: string
    beginDocDate?: string
    endDocDate?: string
    beginCustDeliveryDate?: string
    endCustDeliveryDate?: string
    [property: string]: any
  }

  type PagedSearchQueryForProcessPrice = PagedRequestQuery & {
    beginDocDate?: string
    endDocDate?: string
    deptId?: string
    sampGoodsName?: string
    sampGoodsNo?: string
    docStatus?: string
  }

  type PagedSearchQueryForIssuing = PagedRequestQuery & {
    beginDocDate?: string
    endDocDate?: string
    deptId?: string
    sampGoodsName?: string
    sampGoodsNo?: string
    docStatus?: string
  }

  type FussyMatching = {
    keyword?: string | string[] | null
    status?: string
  }

  type ApprovalConfig = {
    bizName: string
    chkModel: string
    compId: string
    chkType?: string | null
    chkdtlId?: string | null
    deptId: string
    compName: string
    rcvCompName?: string
    rcvCompId?: string
    dfAssigner: string
    dfAssignerName: string
    dtlList: SysApprovalDtlDto[] | null
    fisPublicly: string
    id: string
    menuId: string
    ownerUserList: null | { id: string; userId: string; userName: string }[]
    userId: null | string
    userName: null | string
    workbenchAlerted: string
  }

  type PagedRequestQueryWithFussyMatching = PagedRequestQuery & FussyMatching

  interface StdItem {
    id: string
    masId: string
    qltItemId: string
    qltItemName: string
    qltItemPic: string
    qltItemVideo: string
    qltTypeId: string
    remark: string
    qty?: number
    seqCrossNumber: number
  }

  interface BillConfig {
    billConfig?: KeyValuePair
    globalConfig?: KeyValuePair
    billUserConfig?: BillUserConfig[]
    approval?: ApprovalConfig
    stdGroupType?: KeyValuePair
    std?: StdItem[]
  }

  interface DetailWithBillConfig<T> extends BillConfig, InfoResponse<T> {
    detail: T
  }

  interface PagedResponse<T> extends BillConfig {
    records: T[]
    current: number
    size: number
    total: number
    pages: number
  }

  interface ConfigResponse {
    billConfig: KeyValuePair
    globalConfig: KeyValuePair
    billUserConfig: BillUserConfig[]
    approval: {
      bizName: string
      chkModel: string
      compId: string
      compName: string
      deptId: string
      deptName: string
      dfAssigner: string
      dfAssignerName: string
      dtlList: SysApprovalDtlDto[] | null
      fisPublicly: string
      id: string
      menuId: string
      ownerUserList: null | { id: string; userId: string; userName: string }[]
      userId: null | string
      userName: null | string
      workbenchAlerted: string
    }
    std?: StdItem[]
  }

  interface CommonResponse {
    code: number
    data?: { [key: string]: object }
    message: string
  }

  interface GeneralResponse<T> {
    code: number
    data?: T
    message: string
  }

  interface PagedDataResponse<T> {
    data: PagedResponse<T>
    code: number
    message: string
  }
  interface ConfigPagedDataResponse {
    data: ConfigResponse
    code: number
    message: string
  }

  interface ArrayDataResponse<T> {
    data: T[]
    code: number
    message: string
  }

  interface SystemRole {
    compId?: string
    createBy?: string
    createTime?: string
    delFlag?: string
    id: string
    remark?: string
    roleName: string
    roleSort?: string
    status: string
    updateBy?: string
    type: string
    updateTime?: string
    [property: string]: any
  }

  interface SystemRoleAuthorizationRequestParams {
    roleId: string
    // menu ids用逗号连接
    menuIds: string
  }

  type SystemRoleRequestParams = Partial<SystemRole>

  interface SystemRoleType {
    value: number
    label: string
  }

  /**
   * Organization
   */
  interface BaseOrganization {
    code?: string
    createBy?: string
    createTime?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type BaseOrganizationRequestParams = Partial<BaseOrganization>

  type LoginRequestParams = {
    username: string
    password: string
    rememberMe: boolean
  }

  type ExtendedMenuOption = MenuOption & { text: string; url?: string }
  type ExtendedMenuGroupOption = MenuGroupOption & {
    text: string
    url?: string
  }
  type ExtendedMenuDividerOption = MenuDividerOption & {
    text: string
    url?: string
  }

  type CustomMenuOption = ExtendedMenuDividerOption | ExtendedMenuGroupOption | ExtendedMenuOption

  interface InfoResponse<T> {
    data: T
    code: number
    message: string
  }
  interface InfoConfigData<T> {
    billConfig: any
    billUserConfig: BillUserConfig[]
    detail: T
    globalConfig: any
  }
  interface InfoConfigResponse<T> {
    data: InfoConfigData<T>
    code: number
    message: string
  }

  interface User {
    accountNonExpired: boolean
    accountNonLocked: boolean
    compId: string
    compName: string
    credentialsNonExpired: boolean
    deptId: string
    deptName: string
    whId: string
    whName: string
    empId: string
    empCode: string
    empName: string
    enabled: boolean
    name: string
    // 1 系统管理员 2 组织用户  3 操作员
    isAdmin: '2' | '3' | '1'
    procedureId: string
    procedureName: string
    teamId: string
    teamName: string
    userId: string
    username: string
    authorities: {
      authority: string
    }[]
    [property: string]: any
  }

  type MenuTreeNode = {
    text: string
    key: string
    url?: string
    children?: MenuTreeNode[]
  }

  type AxiosResponseInterceptorError = {
    message: string
    name: string
    code: number
  }

  interface SystemMenu {
    id: string
    parentId?: string
    code?: string
    name?: string
    url?: string
    icon?: string
    type?: number
    sort?: string
    prefix?: () => VNodeChild
    children: SystemMenu[] | undefined
    [property: string]: any
  }

  type SystemMenuRequestParams = Partial<SystemMenu>
  /**
   * Dept
   */
  interface BaseDepartment {
    code?: string
    createBy?: string
    createTime?: string
    delFlag?: number
    deptList?: BaseDepartment[]
    compId?: string
    id: string
    name: string
    parentId: string
    remark?: string
    deptSectionAttriId?: string
    sort?: number
    status: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type BaseDepartmentRequestParams = Partial<BaseDepartment>

  type BaseDepartmentRequestQuery = {
    compId: string
  }

  type UserDataScope = {
    id?: string
    businessId?: string
    businessName?: string
    seqCrossNumber?: number
    [property: string]: any
  }

  /**
   * User
   */
  interface SystemUser {
    avatar?: string
    compId?: string
    createBy?: string
    createTime?: string
    deptId?: string
    email?: string
    empId?: string
    id: string
    status: string
    compScopeIds: UserDataScope[]
    deptScopeIds: UserDataScope[]
    whScopeIds: UserDataScope[]
    isAdmin?: string
    mobile?: string
    name: string
    password?: string
    remark?: string
    status: string
    teamId?: string
    updateBy?: string
    updateTime?: string
    username: string
    workId?: string
    roleIdStr?: string
    [property: string]: any
  }

  type SystemUserRequestParams = Partial<SystemUser>

  interface SystemUserPagedRequestQuery extends PagedRequestQuery {
    username?: string
    companyId?: string
    menuId?: string
  }

  interface SystemParameter {
    description?: string
    globalConfig?: KeyValuePair
    id?: string
    menuId?: string
    [property: string]: any
  }

  interface BaseClass {
    code?: string
    createBy?: string
    createTime?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type BaseClassRequestParams = Partial<BaseClass>

  interface MaterialSizeRule {
    id: string
    status: string
    ruleName: string
    sizeList: MaterialSizeRuleItem[]
    [property: string]: any
  }

  type MaterialSizeRuleItem = { sizeId: string; sizeName: string }

  type MaterialSizeRuleRequestParams = Partial<MaterialSizeRule>

  interface MaterialFont {
    code?: string
    createBy?: string
    createTime?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type MaterialFontRequestParams = Partial<MaterialFont>

  interface MaterialTwist {
    code?: string
    createBy?: string
    createTime?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type MaterialTwistRequestParams = Partial<MaterialTwist>

  interface MaterialColor {
    code?: string
    colorFlag?: number
    colorSystemId?: string
    createBy?: string
    createTime?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type MaterialColorRequestParams = Partial<MaterialColor>

  interface MaterialSize {
    code?: string
    createBy?: string
    createTime?: string
    id: string
    name: string
    sortNumber: number
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type MaterialSizeRequestParams = Partial<MaterialSize>

  interface MaterialUnit {
    code?: string
    createBy?: string
    createTime?: string
    id: string
    name: string
    remark?: string
    baseUnitId?: string
    unitRate?: number
    measureMethod: string
    status: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type MaterialUnitRequestParams = Partial<MaterialUnit>

  type ObjectType = {
    [property: string]: any
  }

  type ThemeVariant = 'default' | 'primary' | 'success' | 'info' | 'warning' | 'error'

  interface TreeNode {
    id: string
    children?: TreeNode[]
    [property: string]: any
  }

  // 花型
  interface MaterialStyle {
    code?: string
    crateUser?: User
    createBy?: string
    createTime?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    updateUser?: User
    [property: string]: any
  }

  type MaterialStyleRequestParams = Partial<MaterialStyle>

  // 组件
  interface MaterialParts {
    code?: string
    crateUser?: User
    createBy?: string
    createTime?: string
    id: string
    name: string
    remark?: string
    status: string
    type: string
    updateBy?: string
    updateTime?: string
    updateUser?: User
    [property: string]: any
  }

  type MaterialPartsRequestParams = Partial<MaterialParts>

  // 色系
  interface MaterialColorSystem {
    code?: string
    crateUser?: User
    createBy?: string
    createTime?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    updateUser?: User
    [property: string]: any
  }

  type MaterialColorSystemRequestParams = Partial<MaterialColorSystem>

  // 色号
  interface MaterialColorNumber {
    code?: string
    crateUser?: User
    createBy?: string
    createTime?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    updateUser?: User
    [property: string]: any
  }

  type MaterialColorNumberRequestParams = Partial<MaterialColorNumber>

  interface MaterialItemCategory {
    children?: MaterialItemCategory[]
    code?: string
    createBy?: string
    createTime?: string
    delFlag?: number
    id: string
    name: string
    parentId?: string
    remark?: string
    sort?: number
    status: string
    // 分类类型 1:产品 2:物料
    type: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type MaterialItemCategoryRequestParams = Partial<MaterialItemCategory>

  interface MaterialItem {
    type?: number // 1 产品 2 物料
    attributeNameEmpty?: string
    auditorId?: string
    auditTime?: string
    baseUomId?: string
    baseUomName?: string
    bomUnitId?: string
    bomUnitName?: string
    purchUnitId?: string
    purchUnitName?: string
    categoryId?: string
    code?: string
    colorIds?: string
    colorList?: ColorInputParam[]
    custExceptionNo?: string
    fontIds?: string
    fontList?: InputParam[]
    spefList?: InputParam[]
    batchList?: InputParam[]
    twistList?: InputParam[]
    unitIds?: string
    unitList?: InputParam[]
    createBy?: string
    createTime?: string
    id: string
    materialColorId?: string
    materialColorName?: string
    name: string
    partsList?: ItemPartParam[]
    partsId?: string
    remark?: string
    sizeList?: InputParam[]
    sizeIds?: string
    status: string // 0 未审核 1 已审核 3 已作废
    styleList?: InputParam[]
    styleIds?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type MaterialSlaveDtoTarget =
    | 'Styles'
    | 'Colors'
    | 'Twists'
    | 'Sizes'
    | 'Parts'
    | 'BatchNumbers'
    | 'Specs'
    | 'Units'
    | 'Fonts'

  type InputParam = {
    id?: string
    remark?: string
    name?: string
    seqCrossNumber: number
    [property: string]: any
  }

  type ColorInputParam = InputParam & {
    colorSystemId?: string
    colorNumId?: string
    colorNumName?: string
    colorSystemName?: string
    materialColorId?: string
    materialColorName?: string
    [property: string]: any
  }

  type ItemPartParam = {
    baseRate?: number
    id?: string
    isTransCode?: StringOrNumber
    rate?: number
    remark?: string
    seqCrossNumber: number
    [property: string]: any
  }

  type MaterialItemRequestParams = Partial<MaterialItem>

  type RuleType =
    | 'string'
    | 'number'
    | 'boolean'
    | 'method'
    | 'regexp'
    | 'integer'
    | 'float'
    | 'array'
    | 'object'
    | 'enum'
    | 'date'
    | 'url'
    | 'hex'
    | 'email'
    | 'pattern'
    | 'any'

  interface AuxiliaryMachineSize {
    code?: string
    createBy?: string
    createTime?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type AuxiliaryMachineSizeRequestParams = Partial<AuxiliaryMachineSize>

  interface AuxiliaryMachineType {
    code?: string
    compId: string
    deptId: string
    id: string
    name: string
    remark?: string
    status: string
    [property: string]: any
  }

  type AuxiliaryMachineTypeRequestParams = Partial<AuxiliaryMachineType>

  interface AuxiliaryMachine {
    code?: string
    createBy?: string
    createTime?: string
    deptId?: string
    deptName?: string
    id: string
    mcSizeId?: string
    name: string
    status: string
    type?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type AuxiliaryMachineRequestParams = Partial<AuxiliaryMachine>

  /**
   * TerminalDeviceAddForm
   */
  interface AuxiliaryTerminalDevice {
    /**
     * 设备编码
     */
    code?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 允许多次扫描 0否 1是
     */
    fisAllowMultipleScan?: string
    /**
     * 允许超继承产量 0否 1是
     */
    fisAllowOverYield?: string
    /**
     * 组别按设备绑定写入产量设置 0否 1是
     */
    fisTeamBoundDevice?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 设备名称
     */
    name?: string
    /**
     * 超出产量
     */
    overYield?: number
    /**
     * 生产工序
     */
    procedureId?: string
    /**
     * 说明
     */
    remark?: string
    /**
     * 状态 0->禁用 1->正常
     */
    status?: string
    /**
     * 生产小组
     */
    teamId?: string
    /**
     * 终端属性 1工位机 2手机 3平板 4其它
     */
    terminalProperties?: string
    /**
     * 发货仓
     */
    whCodeId?: string
    /**
     * 本位仓
     */
    whId?: string
    deptList?: { deptId: string; deptName?: string }[]
    [property: string]: any
  }

  type AuxiliaryTerminalDeviceRequestParams = Partial<AuxiliaryTerminalDevice>

  interface CorrespondentCustomer {
    addrinfo?: string
    bankAccount?: string
    bankDeposit?: string
    code?: string
    compId: string
    contactPerson?: string
    contactPhone?: string
    createBy?: string
    createTime?: string
    creditcode?: string
    ctype?: number
    currency?: number
    deptId: string
    email?: string
    empId?: string // 分管人员
    id: string
    legalRepresentative?: string
    name: string
    remark?: string
    shortName?: string
    status: string
    stype?: string
    suppliyType?: string
    tax?: string
    type: number // 1 客户 2 供应商
    updateBy?: string
    updateTime?: string
    compId?: string
    [property: string]: any
  }

  type CorrespondentCustomerRequestParams = Partial<CorrespondentCustomer>

  // 生产小组
  interface AuxiliaryWorkGroup {
    code?: string
    compId?: string
    contactPhone?: string
    deptId: string
    id: string
    status: string
    machineQty?: number
    name: string
    personQity?: number
    principal?: string
    remark?: string
    status: string
    createBy?: string
    createTime?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type AuxiliaryWorkGroupRequestParams = Partial<AuxiliaryWorkGroup>

  // 针数资料
  interface AuxiliaryStitchNumber {
    assetDeptId?: string
    billNo?: string
    code?: string
    compId?: string
    id?: string
    itemId?: string
    masId?: string
    menuId: string
    name?: string
    status?: string
    stitchValue?: number
    deptId?: string
    remark?: string
    [property: string]: any
  }

  type AuxiliaryStitchNumberRequestParams = Partial<AuxiliaryStitchNumber>

  type TableDataListEmits = ((evt: 'edited') => void) &
    ((evt: 'updated') => void) &
    ((evt: 'hide') => void) &
    ((evt: 'drawer') => void) &
    ((evt: 'modal') => void) &
    ((evt: 'reload') => void)

  type SearchConditionType = 'text' | 'radio' | 'select' | 'date'

  interface BasePosition {
    code?: string
    createBy?: string
    createTime?: string
    id: string
    name: string
    postType: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type BasePositionRequestParams = Partial<BasePosition>

  interface MaterialSpec {
    code?: string
    createBy?: string
    createTime?: string
    createTimeStr?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    updateTimeStr?: string
    [property: string]: any
  }

  type MaterialSpecRequestParams = Partial<MaterialSpec>

  interface MaterialBatchNumber {
    code?: string
    createBy?: string
    createTime?: string
    createTimeStr?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    updateTimeStr?: string
    [property: string]: any
  }

  type MaterialBatchNumberRequestParams = Partial<MaterialBatchNumber>

  type FormCommonStore =
    (typeof import('./src/stores/material/material-font'))['useMaterialFontStore']

  type FormCommonParams = {
    name?: string
    code?: string
    remark?: string
    controlPoint?: string
    [property: string]: any
  }

  type ProductSupplyStore =
    | (typeof import('./src/stores/material/material-font'))['useMaterialFontStore']
    | (typeof import('./src/stores/material/material-font'))['useMaterialFontStore']
    | (typeof import('./src/stores/material/material-unit'))['useMaterialUnitStore']
    | (typeof import('./src/stores/material/material-size'))['useMaterialSizeStore']
    | (typeof import('./src/stores/material/material-twist'))['useMaterialTwistStore']
    | (typeof import('./src/stores/material/material-spec'))['useMaterialSpecStore']
    | (typeof import('./src/stores/material/material-batch-number'))['useMaterialBatchNumberStore']

  interface HumanNation {
    code?: string
    id: string
    name: string
    remark?: string
    status: string
    createBy?: string
    createTime?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type HumanNationRequestParams = Partial<HumanNation>

  interface HumanEducation {
    code?: string
    id: string
    name: string
    remark?: string
    status: string
    createBy?: string
    createTime?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type HumanEducationRequestParams = Partial<HumanEducation>
  type CommonOption = { label: string; value: string }

  interface HumanEmployee {
    addrinfo?: string
    birthDate?: string
    joinDate?: string
    leaveDate?: string
    classId: string
    code?: string // 员工编号
    compId: string
    contactPhone?: number
    deptId: string
    eduId: string
    email?: string
    empProperties: string
    id: string
    idcardNumber?: string
    imageFile?: string
    maritalStatus: string
    name: string
    nationId: string
    nativePlace?: string
    postId: string
    remark?: string
    rfidId?: string // 员工卡
    sex: string
    teamId: string
    workingStatus: string
    [property: string]: any
  }

  type HumanEmployeeRequestParams = Partial<HumanEmployee>

  interface ProcessAddForm {
    code?: string
    compId: string
    deptId: string
    id: string
    inheritProcessId?: string
    isCalInventory?: string
    isInspectionProcess?: string
    isTransfer?: string
    mcTypeId?: string
    name?: string
    processNodesId?: string
    processTypeId?: string
    remark?: string
    standardWorkingHours?: number
    status: string
    technicalLevelId?: string
    technicalLevelRate?: number
    wageOption?: string
    whCodeId?: string
    whId?: string
    [property: string]: any
  }

  interface ProduceProcessType {
    code?: string
    createBy?: string
    createTime?: string
    deptSectionAttriName?: string
    deptSectionAttriId?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type ProduceProcessTypeRequestParams = Partial<ProduceProcessType>

  interface ProduceProcessNode {
    code?: string
    compId: string
    createBy?: string
    createTime?: string
    deptId: string
    id: string
    isSewing?: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    wageOption?: string
    [property: string]: any
  }

  type ProduceProcessNodeRequestParams = Partial<ProduceProcessNode>

  interface ProduceProcess {
    code?: string
    compId: string
    deptId: string
    id: string
    inheritProcessId: string
    isCalInventory?: string
    controllerNodes: string // 0->报工工序 1->白坯检验 2->色检 3->成品检验 4->调拨工序
    isInspectionProcess?: string
    isTransfer?: string
    mcTypeId: string
    name: string
    processNodesId: string
    processTypeId: string
    remark?: string
    standardWorkingHours?: number
    status: string
    technicalLevelId: string
    technicalLevelRate?: number
    wageOption?: string
    whCodeId: string
    whId: string
    [property: string]: any
  }

  type ProduceProcessRequestParams = Partial<ProduceProcess>

  interface ProduceProcessSub {
    beginDate?: string
    createTime?: string
    endDate?: string
    id?: string
    masId?: string
    /**
     * 机形
     */
    mcTypeId?: string
    menuId?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 单价
     */
    price?: number
    /**
     * 生产工序
     */
    procedureId?: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 标准SAN/s
     */
    standardSam?: number
    /**
     * 标准工时
     */
    standardWorkingHours?: number
    /**
     * 技术等级
     */
    technicalLevelId?: string
    /**
     * 技术等级基数
     */
    technicalLevelRate?: number
    /**
     * 工序描述
     */
    workDesc?: string
    [property: string]: any
  }

  interface ProduceTechLevel {
    code?: string
    compId: string
    createBy?: string
    createTime?: string
    createTimeStr?: string
    deptId: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    updateTimeStr?: string
    [property: string]: any
  }

  type ProduceTechLevelRequestParams = Partial<ProduceTechLevel>

  interface ProduceQualityInspection {
    auditorId?: string
    auditTime?: string
    billNo?: string
    chkdtlId?: string
    compId?: string
    createBy?: string
    createTime?: string
    delIds?: string[]
    deptId?: string
    description?: string
    docDate: string | null
    docStatus: string
    dtlList?: ProduceQualityInspectionDtl[]
    id: string
    procedureId: string
    qltName: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type ProduceQualityInspectionRequestParams = Partial<ProduceQualityInspection>

  interface ProduceQualityInspectionDtl {
    id?: string
    masId?: string
    qltItemId?: string
    qltItemPic?: string
    qltItemVideo?: string
    qltTypeId?: string
    qltTypeName?: string
    remark?: string
    seqNumber: number
    [property: string]: any
  }

  type ProduceQualityInspectionDtlRequestParams = Partial<ProduceQualityInspectionDtl> & {
    seqNumber: number
  }

  interface ProduceQualityInspectionType {
    code?: string
    createBy?: string
    createTime?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type ProduceQualityInspectionTypeRequestParams = Partial<ProduceQualityInspectionType>

  interface ProduceInspectionItem {
    code?: string
    compId?: string
    deptId?: string
    id?: string
    name: string
    qltTypeId?: string
    // 1 公司，2 加工商，3 个人
    responsibilityType: '1' | '2' | '3'
    // 0 否  1 是
    fisNeeds: '1'
    remark?: string
    status: string
    [property: string]: any
  }
  type ProduceInspectionItemRequestParams = Partial<ProduceInspectionItem>

  interface ProofingNode {
    code?: string
    createBy?: string
    createTime?: string
    createTimeStr?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    updateTimeStr?: string
    [property: string]: any
  }

  type ProofingNodeRequestParams = Partial<ProofingNode>

  interface ProofingProcess {
    auditorId?: string
    auditTime?: string
    code?: string
    compId: string
    createBy?: string
    createTime?: string
    createTimeStr?: string
    deptId: string
    description?: string
    docDate?: string
    dtls: ProofingProcess[]
    id: string
    isDefault?: string // 0 非默认 1 默认
    name: string
    status: string // 0->未审核；1->已审核
    updateBy?: string
    updateTime?: string
    updateTimeStr?: string
    [property: string]: any
  }

  type ProofingProcessRequestParams = Partial<PartialArrayFields<ProofingProcess>>

  interface ProofingProcessDtl {
    id: string
    masId: string
    memo?: string
    controlPoint?: string
    procedureIds?: string
    procedureNames?: string
    nodeDescription?: string
    sampNodeId: string
    seqNumber: number
    technicalLevelId: string
    [property: string]: any
  }

  type ProofingProcessDtlRequestParams = Partial<ProofingProcessDtl>

  interface ProofingStyle {
    code?: string
    createBy?: string
    createTime?: string
    createTimeStr?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    updateTimeStr?: string
    [property: string]: any
  }

  type ProofingStyleRequestParams = Partial<ProofingStyle>

  interface ProofingType {
    code?: string
    createBy?: string
    createTime?: string
    createTimeStr?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    updateTimeStr?: string
    [property: string]: any
  }

  type ProofingTypeRequestParams = Partial<ProofingType>

  interface ProofingDefectiveList {
    id?: string
    yieldId?: string
    qltItemId?: string
    qty?: string
    memo?: string
    [property: string]: any
  }

  interface ProofingReport {
    barcode: string
    chkdtlId?: string
    clsId?: string
    compId: string
    deptId?: string
    dtlList: ProofingReportDtl[]
    empId: string
    pfApplyId: string
    procedureId: string
    teamId?: string
    workSection?: string
    defectiveList?: ProofingDefectiveList[]
    [property: string]: any
  }
  type ProofingReportRequestParams = Partial<ProofingReport>

  interface ProofingReportDtl {
    auditTime?: string
    auditorId?: string
    auditorName?: string
    chkdtlId?: string
    clsId?: string
    clsName?: string
    colorId?: string
    colorName?: string
    compId?: string
    compName?: string
    createBy?: string
    createByName?: string
    createTime?: string
    defectiveQty?: number
    deptId?: string
    deptName?: string
    docDate?: string
    docStatus: string
    empId?: string
    empName?: string
    errorQty?: number
    fontId?: string
    fontName?: string
    id: string
    partsId?: string
    partsName?: string
    pfApplyId?: string
    procedureId?: string
    procedureName?: string
    qty?: number
    sampGoodsName?: string
    sampGoodsNo?: string
    sizeId?: string
    sizeName: string
    sourceId: string
    styleId?: string
    styleName?: string
    teamId?: string
    teamName?: string
    unitId?: string
    updateBy?: string
    updateByName?: string
    updateTime?: string
    workSection?: string
    [property: string]: any
  }
  type ProofingReportDtlRequestParams = Partial<ProofingReportDtl>

  interface ProofingReportAudit {
    approvalId: string
    approvalName?: string
    billId: string
    billNo?: string
    chkModel?: string
    compId?: string
    fisUnCheck?: string
    giveUpCheck?: string
    menuId?: string
    nextAssignId?: string
    nextAssignUserName?: string
    overCheck?: string
    stepId?: string
    userId?: string
    [property: string]: any
  }
  type ProofingReportAuditRequestParams = Partial<ProofingReportAudit>

  interface ProofingProgress {
    auditorId?: string
    auditTime?: string
    barcode?: string
    beginDocDate?: string
    billNo?: string
    chkdtlId?: string
    clsId?: string
    colorId?: string
    compId?: string
    createBy?: string
    createTime?: string
    defectiveQty?: number
    deptId?: string
    docStatus?: string
    empId?: string
    endDocDate?: string
    errorQty?: number
    fontId?: string
    id?: string
    keyword?: string
    menuId: string
    pageNum?: number
    pageSize?: number
    partsId?: string
    pfApplyId?: string
    pfIssuingDtlId?: string
    procedureId?: string
    qty?: number
    sampGoodsName?: string
    sampGoodsNo?: string
    sizeId?: string
    styleId?: string
    teamId?: string
    unitId?: string
    updateBy?: string
    updateTime?: string
    workSection?: string
    [property: string]: any
  }

  type ProofingProgressRequestParams = Partial<ProofingProgress>

  interface ProofingProgressListItem {
    pfApplyBarcode: string
    pfApplyDocStatus: string
    pfApplyDeptId: string
    pfApplySampGoodsName: string
    pfApplyBillNo: string
    pfApplySampTypeId: string
    pfApplyQty: number
    pfApplyProcessName: string
    pfApplyCategoryName?: string
    pfApplyProcessId: string
    pfApplySizeNames: string
    pfApplyDeptName: string
    pfApplyDyeingSupplierId: string
    pfApplySampGoodsNo: string
    pfApplyStyleNames?: string
    pfApplyCompId: string
    pfApplyCategoryId: string
    pfApplySampTypeName: string
    id: string
    pfApplyDyeSupplierName: string
    pfApplyCompName: string
    pfApplyFontNames?: string
    pfApplyColorNames: string
    pfApplyDeliveryDate: string
    weavingQualityDocDate?: string
    weavingQualityDispcQty?: number
    weavingQualityProcedureNames?: string
    weavingQualityQty?: number
    weavingQualityEmpNames?: string
    weavingEmpNames?: string
    weavingQty?: number
    weavingDocDate?: string
    weavingDispcQty?: number
    weavingProcedureNames?: string
    dyeEmitDispcQty?: number
    dyeEmitProcedureNames?: string
    dyeEmitEmpNames?: string
    dyeRecoverDispcQty?: number
    dyeQualityEmpNames?: string
    dyeRecoverDocDate?: string
    dyeRecoverQty?: number
    dyeRecoverEmpNames?: string
    dyeEmitQty?: number
    dyeQualityProcedureNames?: string
    dyeQualityQty?: number
    dyeRecoverProcedureNames?: string
    dyeEmitDocDate?: string
    dyeQualityDispcQty?: number
    dyeQualityDocDate?: string
    [property: string]: any
  }

  interface ProofingProgressProcedureItem {
    createBy?: string
    createByName?: string
    createTime?: string
    id?: string
    inheritProcessName?: string
    procedureId?: string
    remark?: string
    updateBy?: string
    updateByName?: string
    updateTime?: string
    [property: string]: any
  }

  interface SystemLogging {
    error?: string
    message?: string
    title: string
    status: string
    url: string
    type: number
    [property: string]: any
  }

  interface SystemPrintTemp {
    createBy?: string
    createTime?: string
    createTimeStr?: string
    defaultTempJson?: string
    id: string
    name: string
    remark?: string
    menuId?: string
    status: string
    tempJson: string
    type?: string
    updateBy?: string
    updateTime?: string
    updateTimeStr?: string
    [property: string]: any
  }

  type SystemPrintTempRequestParams = Partial<SystemPrintTemp>

  type ItemType =
    | MaterialStyle
    | MaterialProgram
    | MaterialSizeRule
    | SystemRole
    | SystemUser
    | MaterialItem
    | BasePosition
    | HumanNation
    | AuxiliaryWorkGroup
    | HumanEmployee
    | ProduceProcessNode
    | SystemLogging
    | SystemPrintTemp
    | BaseDepartment
    | ProofingApply
    | ProofingIssue
    | OrderType
    | OrderSale
    | OrderPayment
    | ProduceInspectionItem

  interface BaseWarehouse {
    area?: number
    categoryIds: string
    code?: string
    compId: string
    contactPhone?: string
    deptId: string
    enabledWeaving?: string
    frameQty?: number
    id: string
    name: string
    principal?: string
    remark?: string
    status: string
    [property: string]: any
  }

  type BaseWarehouseRequestParams = Partial<BaseWarehouse>

  interface WarehouseLocationType {
    code?: string
    id: string
    name: string
    remark?: string
    status: string
    [property: string]: any
  }

  type WarehouseLocationTypeRequestParams = Partial<WarehouseLocationType>

  interface WarehouseBoundType {
    code?: string
    compId: string
    createBy?: string
    createTime?: string
    deptId: string
    id: string
    name: string
    remark?: string
    status: string
    typeFlag: string
    docFlag: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type WarehouseBoundTypeRequestParams = Partial<WarehouseBoundTypeRequestParams>

  interface WarehouseLocation {
    code?: string
    compId: string
    deptId: string
    id: string
    name: string
    remark?: string
    status: string
    whId: string
    [property: string]: any
  }

  type WarehouseLocationRequestParams = Partial<WarehouseLocation>

  type ProofingApplyRequestParams = Partial<PartialArrayFields<ProofingApply>>

  interface ProofingApply {
    // 尺码横排标志 0:竖排 1：横排
    auditTime?: string
    auditorId?: string
    backChefId?: string
    billNo: string
    categoryId: string
    chkdtlId?: string
    compId: string
    cptList: ProofingApplyComponent[]
    cptSizeCrossDatas: ProofingApplyComponent[]
    cptSizeCrossMap?: MaterialSizeCrossMap
    costList: ProdOrderWeavingItemLaborCost[]
    createBy?: string
    createTime?: string
    custExceptionNumber: string
    custId: string
    delCptIds?: string[]
    delIds?: string[]
    deliverySampDate?: string | null
    deptId: string
    description?: string
    developmentSigned?: string
    docDate: string | null
    docStatus: string
    dtlList: ProofingApplyDtl[]
    dtlSizeCrossDatas: ProofingApplyDtl[]
    dtlSizeCrossMap?: MaterialSizeCrossMap
    dyeChefId?: string
    dyeQuotedList?: ProofingDyeQuoted[]
    dyeQuotedPrice?: number
    dyeingSupplierId: string
    empId: string
    fisGenerateFront?: string
    fisOffer: string
    fisPrinting: string
    frontChefDiffitRatio?: number
    frontChefId?: string
    id: string
    fisDomesticForeign?: string
    proofingAssistantDiffitRatio?: number
    proofingProcessId?: string | string[]
    proofingProcessName?: string | string[]
    sampGoodsName: string
    sampGoodsNo: string
    sampStyleId?: string
    sampTypeId: string
    sewingProcessList?: ProofingBackSewing[]
    sizeCrossFlag?: '0' | '1'
    status: string
    technicalWriterId?: string
    technologyRequirest?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type ProofingApplyComponentRequestParams = Partial<ProofingApplyComponent> & {
    seqCrossNumber: number
  }

  interface ProofingApplyComponent {
    cptsName?: string
    degreeMethod?: string
    id: string
    masId: string
    memo?: string
    seqCrossNumber: number
    sizeId?: string
    sizeValue?: string
    toleranceAdd?: string
    toleranceSub?: string
    [property: string]: any
  }

  type ProofingApplyDtlRequestParams = Partial<ProofingApplyDtl> & {
    seqCrossNumber: number
  }

  interface ProofingApplyDtl {
    colorId?: string
    fontId?: string
    id?: string
    masId?: string
    memo?: string
    qty?: number
    seqNumber: number
    sizeId?: string
    styleId?: string
    whiteBilletGroupKey?: string
    [property: string]: any
  }

  interface ProofingFrontLogoutSiz {
    craftProject?: string
    fisAllowInputQty?: number
    id: string
    masId?: string
    proofingParamId?: string
    seqNumber: number
    sizeId?: string
    sizeValue?: string | number
    weavingParamId?: string
    [property: string]: any
  }

  type ProofingFrontLogoutSizRequestParams = Partial<ProofingFrontLogoutSiz>

  type MaterialBomOriginParams = {
    weavingParamId?: string
    label?: string
    rate?: number
    weightTotal?: number
    qty?: number
    id?: string
  }

  type LogoutSizeOriginParams = {
    fisAllowInputQty?: number
    seqNumber: number
    partsId?: string
    partsName?: string
    craftProject?: string
    isFirst?: boolean
    sizeList: {
      [key: string]: {
        sizeId: string
        sizeValue?: string | number
        id?: string
        weavingParamId?: string
      }
    }
  }

  interface ProofingFrontMaterial {
    batchNumberId?: string
    colorId?: string
    id: string
    itemId?: string
    masId?: string
    materialId?: string
    materialSupplierId?: string
    memo?: string
    proofingFrontId?: string
    qty?: number
    rate?: number
    seqNumber: number
    twistId?: string
    unitId?: string
    weavingParamId?: string
    sizeList?: MaterialBomOriginParams[]
    [property: string]: any
  }

  type ProofingFrontMaterialRequestParams = Partial<ProofingFrontMaterial>

  interface ProofingBackAccessories {
    batchNumberId?: string
    categoryId?: string
    colorId?: string
    id: string
    itemId?: string
    masId: string
    materialSupplierId?: string
    memo?: string
    qty?: number
    rate?: number
    seqNumber: number
    spefId?: string
    unitId?: string
    weavingParamId: string
    [property: string]: any
  }

  type ProofingBackAccessoriesRequestParams = Partial<ProofingBackAccessories> & {
    seqNumber: number
  }

  interface ProofingBackSewing {
    id: string
    masId?: string
    memo?: string
    procedureId?: string
    seqNumber: number
    technicalLevelId?: string
    [property: string]: any
  }

  type ProofingBackSewingRequestParams = Partial<ProofingBackSewing>

  /**
   * ProofingApplyDtl
   */
  interface ProofingApplyDtl {
    colorId?: string
    fontId?: string
    id: string
    masId: string
    memo?: string
    qty?: number
    seqNumber: number
    sizeId?: string
    styleId?: string
    [property: string]: any
  }

  type ProofingApplyDtlRequestParams = Partial<ProofingApplyDtl>

  /**
   * ProofingFrontWeaving
   */
  interface ProofingFrontWeaving {
    colorId?: string
    fabricFactor?: number
    fdProgramId?: string
    fisTransCode?: string | number
    fontId?: string
    id: string
    logoutTime?: number
    logoutWeight?: number
    masId?: string
    mcSizeId?: string
    partsId?: string
    productFactor?: number
    seqNumber: number
    sizeId?: string
    styleId?: string
    transSizeId?: string
    transStyleId?: string
    [property: string]: any
  }

  type ProofingFrontWeavingRequestParams = Partial<ProofingFrontWeaving> & {
    seqNumber: number
  }

  /**
   * ProofingDyeQuoted
   */
  interface ProofingDyeQuoted {
    id?: string
    masId?: string
    partsId?: string
    qty?: number
    seqNumber: number
    targetQuoted?: number
    unitId?: string
    vendorQuoted?: number
    [property: string]: any
  }

  type ProofingDyeQuotedRequestParams = Partial<ProofingDyeQuoted> & {
    seqNumber: number
  }

  interface MaterialProgram {
    code?: string
    createBy?: string
    createTime?: string
    createTimeStr?: string
    id: string
    name: string
    remark?: string
    status: string
    updateBy?: string
    updateTime?: string
    updateTimeStr?: string
    [property: string]: any
  }

  type MaterialProgramRequestParams = Partial<MaterialProgram>

  interface ProofingIssuing {
    auditorId?: string
    auditTime?: string
    billNo: string
    categoryId: string
    compId: string
    createBy?: string
    createTime?: string
    deptId: string
    description?: string
    docDate: string | null
    docStatus: string
    dtlList: ProofingIssuingDtl[]
    id: string
    status: string
    pfApplyBillNo: string
    pfApplyId: string
    proofingProcessId?: string
    sampGoodsName: string
    sampGoodsNo: string
    sampTypeId: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type ProofingIssuingRequestParams = Partial<PartialArrayFields<ProofingIssuing>>

  interface ProofingIssuingDtl {
    basketNum?: number
    colorId: string
    fisCancelCard?: string
    fisVoid?: string
    fontId: string
    id: string
    masId: string
    memo?: string
    partsId?: string
    pfApplyDtlId?: string
    barcode?: string
    rfidId?: string
    qty?: number
    pfApplyDtlId?: string
    seqNumber: number
    sizeId: string
    stainCylinderNum?: string
    styleId: string
    unitId: string
    [property: string]: any
  }

  type ProofingIssuingDtlRequestParams = Partial<ProofingIssuingDtl>

  interface ProofingIssuingBatchDetail {
    auditorId?: string
    auditTime?: string
    categoryId?: string
    colorId?: string
    compId?: string
    completionStatus?: string
    createBy?: string
    createTime?: string
    deptId: string
    description?: string
    fontId?: string
    pfApplyDtlId: string
    id: string
    memo?: string
    partsId?: string
    pfApplyBillNo: string
    pfApplyId: string
    unSchedulingQty: number
    basketNum?: number
    currSchedulingQty?: number
    qty: number
    proofingProcessId?: string
    sampGoodsName?: string
    sampGoodsNo?: string
    sampTypeId?: string
    sizeId?: string
    styleId?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  interface OrderMain {
    auditorId?: string
    auditTime?: string
    billNo?: string
    ccyId?: string
    chkdtlId?: string
    compId: string
    createBy?: string
    createTime?: string
    custDeliveryDate?: string | null
    custId: string
    deptId: string
    description?: string
    docDate: string
    docStatus: string
    dyeingSupplierId: string
    empId: string
    fisPrinting: string
    frontChefId?: string
    id: string
    orderNo: string
    orderTypeId: string
    payMethodId: string
    proofingBillId?: string
    proofingBillNo?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }
  type OrderMainRequestParams = Partial<OrderMain>

  interface OrderSave {
    auditorId?: string
    auditTime?: string
    billNo?: string
    ccyId?: string
    chkdtlId?: string
    compId: string
    cptSizeCrossDatas?: MapString[]
    createBaseItem: string
    createBy?: string
    createTime?: string
    custDeliveryDate?: string | null
    custId: string
    delIds?: string[]
    deptId: string
    description?: string
    docDate: string
    docStatus?: string
    dtlList?: OrderDtl[]
    dtlSizeCrossDatas?: MapString[]
    dtlSizeCrossMap?: MapString
    cupSizeMap?: KeyValuePair
    dyeingSupplierId: string
    empId: string
    fisPrinting: string
    frontChefId?: string
    id?: string
    itemCode: string
    itemId?: string
    itemName: string
    menuId: string
    orderNo: string
    orderTypeId: string
    payMethodId: string
    proofingBillId?: string
    proofingBillNo?: string
    sizeCrossFlag?: '0' | '1'
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }
  type OrderSaveRequestParams = Partial<OrderSave>

  interface MapString {
    [property: string]: any
  }
  interface OrderDtl {
    amount?: number
    auditorId?: string
    auditTime?: string
    billNo?: string
    ccyId?: string
    chkdtlId?: string
    colorId?: string
    compId?: string
    createBy?: string
    createTime?: string
    custDeliveryDate?: string
    custId?: string
    deptId?: string
    description?: string
    docDate?: string
    dyeingSupplierId?: string
    empId?: string
    fisPrinting?: string
    fontId?: string
    frontChefId?: string
    id?: string
    itemCode?: string
    itemId?: string
    itemName?: string
    masId?: string
    memo?: string
    orderNo?: string
    orderTypeId?: string
    partsId?: string
    payMethodId?: string
    poNo?: string
    price?: number
    proofingBillId?: string
    proofingBillNo?: string
    qty?: number
    seqCrossNumber?: number
    seqNumber?: number
    sizeId?: string
    styleId?: string
    throwingQty?: number
    unitId?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }
  interface ProduceOrderBom {
    itemCode?: string
    itemId: string
    itemName?: string
    masId: string
    sizeCrossData?: ProduceOrderBomSizesCrossDataItem[]
    sizeCrossMap?: KeyValuePair
    muftingPrgSizeCrossMap?: KeyValuePair
    muftingPrgDtlList?: MuftPrgDtlList[]
    muftPrgSizeCrossMap?: KeyValuePair
    muftPrgDtlList?: MuftPrgDtlList[]
    muftPrgSizeCrossData?: MuftPrgSizeCrossData[]
    muftingPrgSizeCrossData?: MuftPrgSizeCrossData[]
    dosageWtDtlList?: MuftPrgSizeCrossData[]
    dosageWtSizeCrossData?: MuftPrgSizeCrossData[]
    dosageWtSizeCrossMap?: KeyValuePair
    [property: string]: any
  }
  interface MuftPrgSizeCrossData {
    colorName?: string
    seqCrossNumber?: string
    colorId?: string
    itemCode?: string
    uniqueItem?: string
    styleName?: string
    itemName?: string
    fontId?: string
    styleId?: string
    partsId?: string
    technologyitem?: string
    itemId?: string
    fontName?: string
    partsName?: string
    [property: string]: any
  }
  interface MuftPrgDtlList {
    id?: string
    masId?: string
    dtlId?: string
    seqNumber: number
    seqCrossNumber?: number
    itemId?: string
    itemCode?: string
    itemName?: string
    partsId?: string
    partsName?: string
    partsType?: string
    colorId?: string
    colorName?: string
    sizeId?: string
    sizeName?: string
    styleId?: string
    styleName?: string
    fontId?: string
    fontName?: string
    ratioUniqueId?: string
    pgwtType?: string
    programId?: string
    programName?: string
    programFileName?: string
    programFileUrl?: any
    logoutWeight?: number
    mcTypeId?: string
    mcTypeName?: string
    mcSizeId?: string
    mcSizeName?: string
    logoutTime?: string
    logoutWidth?: string | number
    logoutHeight?: string | number
    wearRate?: string | number
    stdFrameQty?: string | number
    uniqueItem?: string
    [property: string]: any
  }

  interface ProduceMaterialRequirementItem {
    materialSupplierName?: string
    planQty?: string
    twistId?: string
    colorId?: string
    materialColorName?: string
    materialSupplierId?: string
    weavingRatioName?: string
    mateItemCode?: string
    fontId?: string
    styleId?: string
    materialColorId?: string
    unitId?: string
    unitName?: string
    partsId?: string
    batchNumberId?: string
    groupUkId?: string
    itemId?: string
    productFactor?: string
    twistName?: string
    fabricFactor?: string
    mateItemName?: string
    weavingRatioId?: string
    issuQty?: string
    groupUkName?: string
    materialItemId?: string
    batchNumberName?: string
    [property: string]: any
  }

  interface OrderSaleComment {
    id?: string // 主键ID
    masId?: string // 主表ID
    seqNumber?: number // 序号
    itemId?: string // 货品Id
    fisNotePrint?: string // 打印否（建议用 '0' | '1'，如只允许0/1）
    fisDyePrint?: string // 打印否（建议用 '0' | '1'）
    notes?: string // 注意事项
    dyeMemo?: string // 染色工艺要求
    imgUrl?: string // 图样地址
    [property: string]: any
  }

  interface ProduceMaterialRequirementSummaryItem {
    id?: string
    masId?: string
    materialItemId?: string
    mateItemCode?: string
    mateItemName?: string
    materialColorId?: string
    materialColorName?: string
    twistId: string
    twistName: string
    batchNumberId: string
    batchNumberName?: string
    materialSupplierId: string
    materialSupplierName?: string
    unitId: string
    unitName: string
    qty: number
    weavingRatioId?: string
    weavingRatioName?: string
    productFactor?: string
    fabricFactor?: string
    [property: string]: any
  }

  interface ProduceOrderBomSizesCrossDataItem {
    colorId?: string
    colorName?: string
    fisTransCode?: string
    fontId?: string
    fontName?: string
    partsId?: string
    partsName?: string
    seqCrossNumber?: string
    sourceIds?: string
    styleId?: string
    styleName?: string
    sysUniqueId?: string
    transSizeId?: string
    transSizeName?: null | string
    [property: string]: any
  }

  interface ScheduleProduceIssue {
    auditorId?: string
    auditTime?: string
    billNo?: string
    compId?: string
    createBaseItem?: string
    createBy?: string
    createTime?: string
    deptId?: string
    description?: string
    detailDtoList?: ScheduleProduceIssueDtl[]
    docDate?: string
    docStatus?: string
    id?: string
    itemId?: string
    nullifyId?: string
    nullifyTime?: string
    processTableId?: string
    prodOrderId?: string
    prodOrderNo?: string
    sizeCrossData?: MapString[]
    sizeCrossMap?: KeyValuePair
    taskDtlId?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  interface ScheduleProduceIssueDtl {
    approvalChkMode?: string
    approvalStepId?: string
    auditorId?: string
    auditTime?: string
    barcode?: string
    basketNum?: string
    billNo?: string
    chkdtlId?: string
    colorId?: string
    compId?: string
    createBaseItem?: string
    createBy?: string
    createTime?: string
    deptId?: string
    description?: string
    docDate?: string
    docStatus: string
    fisCancelCard?: string
    fisVoid?: string
    fontId?: string
    id: string
    itemId?: string
    memo?: string
    nullifyId?: string
    nullifyTime?: string
    partsId?: string
    processTableId?: string
    prodOrderId?: string
    qty?: number
    rfidId?: string
    seqCrossNumber?: number
    sizeCrossData?: MapString[]
    sizeCrossMap?: KeyValuePair
    sizeId?: string
    stainCylinderNum?: string
    styleId?: string
    taskDtlId?: string
    unitId?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  interface ProducePackagingOrExcipient {
    excipientSizeCrossData?: PackagingOrExcipientSizeCrossData[]
    excipientSizeCrossMap?: KeyValuePair
    packagingSizeCrossData?: PackagingOrExcipientSizeCrossData[]
    packagingSizeCrossMap?: KeyValuePair
    masId?: string
    itemId?: string
    sizeCrossType?: number
    sizeCrossFlag?: string
    sizeCrossData: PackagingOrExcipientSizeCrossData[]
    sizeCrossMap: KeyValuePair
    [property: string]: any
  }
  interface PackagingOrExcipientSizeCrossData {
    batchName?: string
    colorName?: string
    materialSupplierName?: string
    seqCrossNumber?: string
    colorId?: string
    itemCode?: string
    materialColorName?: string
    materialSupplierId?: string
    batchId?: string
    mateItemCode?: string
    itemName?: string
    spefName?: string
    rate?: string
    materialColorId?: string
    unitId?: string
    unitName?: string
    spefId?: string
    itemId?: string
    shareSize?: string
    mateItemName?: string
    materialItemId?: string
    shareColor?: string
    dosageQty?: string
    qtyPieces?: number
    diffSizeQty?: string
    diffColorSpef?: string
    diffColorQty?: string
    [property: string]: any
  }

  interface OrderPayment {
    code?: string
    compId?: string
    deptId?: string
    id?: string
    name: string
    remark?: string
    status: string
    [property: string]: any
  }

  type OrderPaymentRequestParams = Partial<OrderPayment>

  interface OrderType {
    code?: string
    compId?: string
    deptId?: string
    id?: string
    name: string
    remark?: string
    status: string
    [property: string]: any
  }

  type OrderTypeRequestParams = Partial<OrderType>

  type FormOrderStore =
    | (typeof import('./src/stores/order/order-type'))['useOrderTypeStore']
    | (typeof import('./src/stores/order/order-payment'))['useOrderPaymentStore']

  interface ProofingProcessPrice {
    auditorId?: string
    auditTime?: string
    beginValidityDate: string | null
    billNo: string
    compId: string
    createBy?: string
    createTime?: string
    deptId: string
    description?: string
    docDate: string | null
    docStatus: string
    dtlList: ProofingProcessPriceDtl[]
    endValidityDate: string | null
    id: string
    status: string
    sampGoodsName: string
    sampGoodsNo: string
    sampTypeId: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type ProofingProcessPriceRequestParams = Partial<PartialArrayFields<ProofingProcessPrice>>

  interface ProofingProcessPriceDtl {
    id: string
    iePrice?: number
    masId: string
    mcTypeId: string
    memo?: string
    procedureId: string
    rocessPrice?: number
    seqNumber: number
    stdTime?: number
    technicalLevelId: string
    [property: string]: any
  }

  type ProofingProcessPriceDtlRequestParams = Partial<ProofingProcessPriceDtl>

  interface WeavingRatio {
    code?: string
    compId: string
    deptId: string
    fabricFactor?: number
    factoryId: string
    id: string
    name: string
    productFactor?: number
    remark?: string
    status: string
    [property: string]: any
  }

  type WeavingRatioRequestParams = Partial<WeavingRatio>

  /**
   * ProofingBomDto
   */
  type ProofingMaterialBomDtoRequestParams = Partial<PartialArrayFields<ProofingMaterialBomDto>>

  interface ProofingMaterialBomDto {
    bomName?: string
    /**
     * 审核人
     */
    auditorId?: string
    auditorName?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 产品分类
     */
    categoryId: string
    categoryName?: string
    /**
     * 所属公司
     */
    compId: string
    compName?: string
    /**
     * 创建人
     */
    createBy?: string
    createByName?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId: string
    deptName?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态
     */
    docStatus: string
    /**
     * BOM物料表
     */
    dtlList: ProofingBomDtlDto[]
    materialDatas: MaterialData[]
    materialSizeCrossMap: ObjectType
    ratioDatas: RatioData[]
    ratioSizeCrossMap: ObjectType
    mtfDatas: RatioData[]
    mtfSizeCrossMap: ObjectType
    /**
     * 生成类型 0->按白坯 1->按颜色
     */
    genType: string
    /**
     * 主键ID
     */
    id: string
    status: string
    /**
     * 打样申请单单号
     */
    pfApplyBillNo: string
    /**
     * 打样申请单Id
     */
    pfApplyId: string
    /**
     * 打样流程
     */
    proofingProcessId: string | string[]
    pfProcessName?: string
    /**
     * 货品名称
     */
    sampGoodsName: string
    /**
     * 样品货号
     */
    sampGoodsNo: string
    /**
     * 样品性质
     */
    sampTypeId: string
    sampTypeName?: string
    /**
     * 修改人
     */
    updateBy?: string
    updateByName?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 版本号
     */
    version?: string
    /**
     * 制作工艺
     */
    weavingManufacturingList: ProofingBomWeavingArtifactDto[]
    /**
     * BOM配比表
     */
    weavingRatioList: ProofingBomWeavingRatioDto[]
    [property: string]: any
  }

  type ProofingBomDtlParts = {
    id: string
    name: string
    code?: string
    status: string
    type: number
    label: string
    value: string
  }

  /**
   * com.tp.future.proofing.dto.ProofingBomDtlDto
   *
   * ProofingBomDtlDto
   */
  type ProofingBomDtlDtoRequestParams = Partial<ProofingBomDtlDto>

  interface ProofingBomDtlDto {
    /**
     * 批号
     */
    batchNumberId?: string
    /**
     * 物料分类
     */
    categoryId: string
    categoryName?: string
    /**
     * 颜色
     */
    colorId?: string
    colorName?: string
    /**
     * 产品从表ID
     */
    dtlId: string
    /**
     * 主键ID
     */
    id: string
    itemCode?: string
    /**
     * 产品
     */
    itemId: string
    itemName?: string
    /**
     * 主表ID
     */
    masId: string
    /**
     * 材料供应商
     */
    materialSupplierId: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 比例(%)
     */
    rate?: number
    /**
     * 序号
     */
    seqCrossNumber: number
    /**
     * 规格
     */
    spefId: string
    spefName?: string
    /**
     * 捻向
     */
    twistId: string
    twistName?: string
    /**
     * 基本单位
     */
    unitId: string
    unitName?: string
    [property: string]: any
  }

  /**
   * com.tp.future.proofing.dto.ProofingBomWeavingManufacturingDto
   *
   * ProofingBomWeavingManufacturingDto
   */
  type ProofingBomWeavingArtifactDtoRequestParams = Partial<ProofingBomWeavingArtifactDto>

  interface ProofingBomWeavingArtifactDto {
    /**
     * 颜色
     */
    colorId: string
    colorName?: string
    /**
     * 提字色
     */
    fontId: string
    fontName?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 下机长度
     */
    logoutHeight?: string
    /**
     * 下机时间/s
     */
    logoutTime?: number
    /**
     * 下机克重/g
     */
    logoutWeight?: number
    /**
     * 下机腰宽
     */
    logoutWidth?: string
    /**
     * 主表ID
     */
    masId: string
    /**
     * 针型
     */
    mcSizeId: string
    mcSizeName?: string
    /**
     * 机器型号
     */
    mcTypeId: string
    mcTypeName?: string
    /**
     * 部件
     */
    partsId: string
    partsName?: string
    /**
     * 程序名ID 后台使用
     */
    programId: string
    /**
     * 程序名
     */
    programName?: string
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId: string
    sizeName?: string
    /**
     * 标准框数量
     */
    stdFrameQty?: number
    /**
     * 花型
     */
    styleId: string
    styleName?: string
    /**
     * 织造损耗率
     */
    wearRate?: number
    [property: string]: any
  }

  /**
   * com.tp.future.proofing.dto.ProofingBomWeavingRatioDto
   *
   * ProofingBomWeavingRatioDto
   */
  type ProofingBomWeavingRatioDtoRequestParams = Partial<ProofingBomWeavingRatioDto>

  interface ProofingBomWeavingRatioDto {
    /**
     * 颜色
     */
    colorId: string
    colorName?: string
    /**
     * 是否转码
     */
    fisTransCode?: string
    /**
     * 提字色
     */
    fontId: string
    fontName?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 主表ID
     */
    masId: string
    /**
     * 部件
     */
    partsId: string
    partsName?: string
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId: string
    sizeName?: string
    /**
     * 上游Id
     */
    sourceIds?: string
    /**
     * 花型
     */
    styleId: string
    styleName?: string
    /**
     * 转后尺码
     */
    transSizeId: string
    /**
     * 织造配比参数
     */
    weavingRatioId: string
    weavingRatioName?: string
    [property: string]: any
  }

  type ProofingMaterialBomDtlRequestQuery = {
    genType: string
    partsIds: string
    pfApplyId: string
    [property: string]: any
  }

  type ApplyDtlWithSizeCrosswise = {
    ratioDatas: ProofingBomWeavingRatioDto[]
    ratioSizeCrossMap: MaterialSizeCrossMap
  }

  type ApplyArtifactWithSizeCrosswise = {
    mtfDatas: {
      colorId: string
      colorName: string
      partsId: string
      partsName: string
      fontId: string
      fontName: string
      styleId: string
      styleName: string
      ratioSeq: string
      technologyitem: string
      seqNumber: number
      sysUniqueId: string
      [property: string]: any
    }[]
    mtfSizeCrossMap: {
      [property: string]: any
    }
  }

  type ProofingMaterialBomSaveRequestParams = {
    auditorId?: string
    auditTime?: string
    billNo?: string
    categoryId?: string
    compId?: string
    createBy?: string
    createTime?: string
    delIds?: string[]
    deptId?: string
    description?: string
    docDate?: string
    docStatus?: string
    dtlFlag?: string
    genType?: string
    id?: string
    materialDatas?: MaterialData[]
    materialSizeCrossMap?: MaterialSizeCrossMap
    pfApplyBillNo?: string
    pfApplyId?: string
    proofingProcessId?: string | string[]
    sampGoodsName?: string
    sampGoodsNo?: string
    sampTypeId?: string
    updateBy?: string
    updateTime?: string
    version?: string
    weavingManufacturingDatas?: ProofingBomWeavingManufacturingSaveRequestParams[]
    weavingRatioDatas?: { [key: string]: string }[]
    weavingRatioSizeCrossMap?: { [key: string]: string }
    [property: string]: any
  }

  type MaterialSizeCrossMap = {
    [property: string]: any
  }

  type MaterialDataRequestParams = Partial<MaterialData>

  type MaterialData = {
    batchNumberId: string
    batchNumberName: string
    categoryId: string
    categoryName: string
    colorId: string
    colorName: string
    fontId: string
    fontName: string
    itemCode: string
    itemColorId: string
    itemColorName: string
    itemId: string
    itemName: string
    materialSupplierId: string
    materialSupplierName: string
    partsId: string
    partsName: string
    qty: string
    rate: string
    ratioFlag: string
    ratioId: string
    ratioSeq: string
    styleId: string
    styleName: string
    twistId: string
    twistName: string
    unitId: string
    unitName: string
    [property: string]: any
  }

  type RatioData = {
    colorId: string
    colorName: string
    fontId: string
    fontName: string
    partsId: string
    partsName: string
    seqNumber: number
    styleId: string
    styleName: string
    sysUniqueId: string
    [property: string]: any
  }

  type ProofingBomWeavingManufacturingSaveRequestParams = {
    colorId?: string
    fontId?: string
    id?: string
    logoutHeight?: string
    logoutTime?: number
    logoutWeight?: number
    logoutWidth?: string
    masId?: string
    mcSizeId?: string
    mcTypeId?: string
    partsId?: string
    programId?: string
    programName?: string
    ratioId: string
    ratioSeq: number
    seqNumber: number
    sizeId?: string
    stdFrameQty?: number
    styleId?: string
    wearRate?: number
    [property: string]: any
  }

  type ProofingBomWeavingRatioForMaterial = {
    colorId: string
    colorName: string
    fisTransCode?: null | string
    fontId: string
    fontName: string
    id: string
    masId?: null | string
    partsId: string
    partsName: string
    seqNumber: 1
    sizeId?: null | string
    sizeName?: null | string
    sourceIds?: null | string
    styleId: string
    styleName: string
    sysUniqueId: string
    transSizeId?: null | string
    transSizeName?: null | string
    weavingRatioId?: null | string
    weavingRatioName?: null | string
  }

  /**
   * SysApprovalDto
   */
  interface SysApprovalDto {
    /**
     * 业务名称
     */
    bizName?: string
    /**
     * 审批模式 0->自由模式 1->审批模式1  2->审批模式2
     */
    chkModel: string
    dtlList: SysApprovalDtlDto[]
    /**
     * 主键ID
     */
    id: string
    status: string
    /**
     * 菜单Id
     */
    menuId: string
    compId: string
    fisPublicly: '0' | '1' // '0' 否  1 '是'
    dfAssigner: string // 默认交办人，自由模式下可编辑
    /**
     * 是否在工作台提醒
     */
    workbenchAlerted: string
    [property: string]: any
  }

  type SysApprovalDtoRequestParams = Partial<PartialArrayFields<SysApprovalDto>>

  /**
   * com.tp.future.framework.dto.SysApprovalDtlDto
   *
   * SysApprovalDtlDto
   */
  interface SysApprovalDtlDto {
    /**
     * 审批节点类型 0->开始节点 1->中间节点 2->结束节点
     */
    chkType: string
    /**
     * 步骤默认值 部门/岗位/用户ids
     */
    dvCmpIds?: string
    /**
     * 审批步骤 默认值
     */
    dvCompList?: SysApprovalDvDto[]
    /**
     * 步骤默认值Ids
     */
    dvIds?: string
    /**
     * 步骤默认值 部门/岗位/用户Names
     */
    dvNames?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 交互方式 0->按岗位 1->按用户
     */
    interactMode: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 下一步骤
     */
    nextStep?: string
    /**
     * 上一步骤
     */
    prevStep?: string
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 步骤名称
     */
    stepName?: string
    [property: string]: any
  }

  type SysApprovalDtlDtoRequestParams = Partial<PartialArrayFields<SysApprovalDtlDto>> & {
    seqCrossNumber: number
  }

  /**
   * com.tp.future.framework.dto.SysApprovalDvDto
   *
   * SysApprovalDvDto
   */
  interface SysApprovalDvDto {
    /**
     * 所属公司
     */
    compId?: string
    compName?: string
    /**
     * 制单部门
     */
    deptId?: string
    deptName?: string
    /**
     * 主键ID
     */
    id?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 交接岗位
     */
    postId?: string
    postName?: string
    /**
     * 审批步骤设定_主键
     */
    stepId?: string
    /**
     * 交接用户
     */
    userId?: string
    [property: string]: any
  }

  type SysApprovalDvDtoRequestParams = Partial<SysApprovalDvDto>

  type BillConfigSetting = {
    label: string
    key: string
    type: 'radio' | 'input' | 'select'
    options: CommonOption[]
    defaultValue?: string
  }

  interface TableSetting {
    billConfig: BillConfig
    billUserColumnDataList?: BillUserConfig[]
    description?: string
    flag: 'list' | 'dtl' | string //list 主表标识 dtl 新增编辑等从表标识
    id?: string
    menuId: string
    userId?: string
    [property: string]: any
  }

  type TableSettingRequestParams = Partial<TableSetting>

  interface BillConfig {
    [property: string]: any
  }
  type BillConfigRequestParams = Partial<BillConfig>

  interface BillUserConfig {
    align?: number
    field?: string
    fixed?: number
    footerAlign?: number
    headerAlign?: number
    hidden?: number
    seq?: number
    showHeaderOverflow?: number
    showOverflow?: number
    title?: string
    width?: string | number
    [property: string]: any
  }
  type BillUserConfigRequestParams = Partial<BillUserConfig>

  type StatusOptionType =
    | 'default'
    | 'tertiary'
    | 'primary'
    | 'success'
    | 'info'
    | 'warning'
    | 'error'

  /**
   * ProofingMaterialBomSubsidiaryAddForm
   */
  interface ProofingMaterialBomSubsidiary {
    auditorId?: string
    auditTime?: string
    billNo: string
    categoryId: string
    compId: string
    createBy?: string
    createTime?: string
    delIds?: string[]
    deptId: string
    description?: string
    docDate: string | null
    docFlag: string
    docStatus: string
    dtlList: ProofingMaterialBomSubsidiaryDtl[]
    id: string
    status: string
    pfApplyBillNo: string
    pfApplyId: string
    proofingProcessId?: string
    sampGoodsName: string
    sampGoodsNo: string
    sampTypeId: string
    updateBy?: string
    updateTime?: string
    version: string
    [property: string]: any
  }

  type ProofingMaterialBomSubsidiaryRequestParams = Partial<
    PartialArrayFields<ProofingMaterialBomSubsidiary>
  >

  /**
   * ProofingMaterialBomSubsidiaryDtlAddForm
   */
  interface ProofingMaterialBomSubsidiaryDtl {
    colorId?: string
    id?: string
    itemColorId?: string
    itemId?: string
    itemSizeId?: string
    masId?: string
    materialSupplierId?: string
    measureMethod?: string
    memo?: string
    qty?: number
    rate?: number
    seqCrossNumber: number | string
    spefId?: string
    unitId?: string
    shareColor?: string
    shareSize?: string
    diffSizeQty?: string
    diffColorSpef?: string
    diffColorQty?: string
    [property: string]: any
  }

  type ProofingMaterialBomSubsidiaryDtlRequestParams = Partial<ProofingMaterialBomSubsidiaryDtl>

  interface ProofingMaterialBomPack {
    auditorId?: string
    auditTime?: string
    billNo: string
    categoryId: string
    compId: string
    createBy?: string
    createTime?: string
    delIds?: string[]
    deptId: string
    description?: string
    docDate?: string | null
    docFlag: string
    docStatus: string
    dtlList: ProofingMaterialBomPackDtl[]
    id: string
    status: string
    pfApplyBillNo: string
    pfApplyId: string
    proofingProcessId?: string
    sampGoodsName: string
    sampGoodsNo: string
    sampTypeId: string
    updateBy?: string
    updateTime?: string
    version: string
    [property: string]: any
  }

  type ProofingMaterialBomPackRequestParams = Partial<PartialArrayFields<ProofingMaterialBomPack>>

  /**
   * ProofingMaterialBomPackDtlAddForm
   */
  interface ProofingMaterialBomPackDtl {
    colorId?: string
    id?: string
    itemColorId?: string
    itemId?: string
    itemSizeId?: string
    masId?: string
    materialSupplierId?: string
    measureMethod?: string
    memo?: string
    qty?: number
    rate?: number
    seqCrossNumber: number
    spefId?: string
    unitId?: string
    [property: string]: any
  }

  type ProofingMaterialBomPackDtlRequestParams = Partial<ProofingMaterialBomPackDtl> & {
    seqCrossNumber: number
  }

  interface BaseCommonRequest<T, D = Partial<T>> {
    getList: (query: PagedRequestQuery) => Promise<AxiosResponse<T[], any>>
    delMasData?: (params: { idList: string[] }) => Promise<AxiosResponse<any, any>>
    search: (query: PagedRequestQuery) => Promise<AxiosResponse<T[], any>>
    [property: string]: any
  }

  interface CommonRequest<T, D = Partial<T>> extends BaseCommonRequest<T, D> {
    getDetail?: (params: { id: string }) => Promise<AxiosResponse<T, any>>
    create: (params: D) => Promise<AxiosResponse<any, any>>
    search: (query: PagedRequestQuery) => Promise<AxiosResponse<T[], any>>
    edit: (params: D) => Promise<AxiosResponse<any, any>>
    updateStatus?: (params: { id: string; status: string }) => Promise<AxiosResponse<any, any>>
    [property: string]: any
  }

  interface BaseEntity extends KeyValuePair {
    id: string
    status?: string
  }

  type ProofingDyeEmissionRequestParams = Partial<ProofingDyeEmission>

  interface ProofingDyeEmission {
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 打样单条码
     */
    barcode?: string
    /**
     * 打样染色发出单号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate: string | null
    /**
     * 审批状态
     */
    docStatus: string
    /**
     * 染厂
     */
    dyeingSupplierId?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 发出批次
     */
    lot?: string
    /**
     * 打样申请单从表Id
     */
    pfApplyDtlId: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 序号
     */
    seqCrossNumber: number
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type FindApprovalUserRequestQuery = {
    menuId: string
    chkModel: string
    approvalId: string
    billId: string
  }

  type AuditRequestParams = {
    approvalId?: string
    approvalName?: string
    billId?: string
    billNo?: string
    nextAssignId?: string
    nextAssignUserName?: string
    chkModel?: string
    overCheck?: string
    fisUnCheck?: string
    giveUpCheck?: string
    menuId?: string
    compId?: string
    ids?: string[]
  }

  /**
   * ScheduleProduceTaskDTO
   */
  interface ScheduleProduceTaskDTO {
    auditorId?: string
    auditTime?: string
    barcode?: string
    billNo: string
    chkdtlId?: string
    compId: string
    createBy?: string
    createTime?: string
    custId: string
    delIds?: string[]
    deliveryDate?: string
    deptId: string
    description?: string
    docDate: string
    docStatus: string
    dtlList?: ScheduleProduceTaskDtlDTO[]
    dyeingSupplierId: string
    empId: string
    finished: string
    id: string
    prodOrderNo?: string
    prodReceptCompId: string
    prodType: number
    sourceBillId?: string
    updateBy?: string
    updateTime?: string
    upstreamOrderNo?: string
    weavingType: string
    [property: string]: any
  }

  type ScheduleProduceTaskDTORequestParams = Partial<
    PartialArrayFields<ScheduleProduceTaskDTO & { seqCrossNumber: number }>
  >

  /**
   * ScheduleProduceTaskDtlDTO
   */
  interface ScheduleProduceTaskDtlDTO {
    colorId?: string
    fdProgramId?: string
    fontId?: string
    id: string
    itemId?: string
    itemName?: string
    logoutTime?: number
    logoutWeight?: number
    lossQty?: number
    lossRate?: number
    masId?: string
    mcSizeId?: string
    memo?: string
    orderAdjustQty?: number
    partsId?: string
    productFactor?: number
    planAdjustQty?: number
    planQty?: number
    poNo?: string
    preSectionPlanQty?: number
    prodOrderNo?: string
    qty?: number
    seqCrossNumber: number
    sizeId?: string
    sourceBillId?: string
    sourceDtlIds?: string
    styleId?: string
    weavingRatioId?: string
    workSection?: number
    [property: string]: any
  }

  type ScheduleProduceTaskDtlDTORequestParams = Partial<ScheduleProduceTaskDtlDTO>

  interface ProofingYield {
    auditTime?: string
    auditorId?: string
    barcode?: string
    beginDocDate?: string
    billNo?: string
    chkdtlId?: string
    clsId?: string
    colorId?: string
    compId?: string
    createBy?: string
    createTime?: string
    defectiveQty?: number
    deptId?: string
    docStatus: string
    empId?: string
    endDocDate?: string
    errorQty?: number
    fontId?: string
    id: string
    keyword?: string
    menuId: string
    partsId?: string
    pfApplyId?: string
    pfIssuingDtlId?: string
    procedureId?: string
    qty?: number
    sampGoodsName?: string
    sampGoodsNo?: string
    sizeId?: string
    styleId?: string
    teamId?: string
    unitId?: string
    updateBy?: string
    updateTime?: string
    workSection: string
    [property: string]: any
  }

  type ProofingYieldRequestParams = Partial<ProofingYield>

  interface ProofingDyeEmitComparison {
    auditorId?: string
    backChefId?: string
    barcode?: string
    beginDocDate?: string
    beginEmitDate?: string
    beginRcvDate?: string
    billNo: string
    categoryId?: string
    colorId?: string
    compId?: string
    createBy?: string
    custExceptionNumber?: string
    custId?: string
    deptId?: string
    description?: string
    developmentSigned?: string
    docStatus: string
    dyeChefId?: string
    dyeEmitDate?: string
    dyeQuotedPrice?: number
    dyeingSupplierId?: string
    empId?: string
    endDocDate?: string
    endEmitDate?: string
    endRcvDate?: string
    fisOffer?: string
    fisPrinting?: string
    fontId?: string
    frontChefDiffitRatio?: number
    frontChefId?: string
    groupByField?: string[]
    id: string
    memo?: string
    menuId: string
    proofingAssistantDiffitRatio?: number
    proofingProcessId?: string
    sampGoodsName?: string
    sampGoodsNo?: string
    sampStyleId?: string
    sampTypeId?: string
    sizeId?: string
    styleId?: string
    technicalWriterId?: string
    technologyRequirest?: string
    updateBy?: string
    [property: string]: any
  }

  type ProofingDyeEmitComparisonRequestParams = Partial<ProofingDyeEmitComparison>

  /**
   * ProofingApplyComparisonTableParam
   */
  interface ProofingDyeRecoveryComparison {
    auditorId?: string
    backChefId?: string
    barcode?: string
    beginDocDate?: string
    beginEmitDate?: string
    beginRcvDate?: string
    billNo?: string
    categoryId?: string
    colorId?: string
    compId?: string
    createBy?: string
    custExceptionNumber?: string
    custId?: string
    deptId?: string
    description?: string
    developmentSigned?: string
    docStatus: string
    dyeChefId?: string
    dyeQuotedPrice?: number
    dyeingSupplierId?: string
    empId?: string
    endDocDate?: string
    endEmitDate?: string
    endRcvDate?: string
    fisOffer?: string
    fisPrinting?: string
    fontId?: string
    frontChefDiffitRatio?: number
    frontChefId?: string
    groupByField?: string[]
    id: string
    memo?: string
    menuId?: string
    proofingAssistantDiffitRatio?: number
    proofingProcessId?: string
    sampGoodsName?: string
    sampGoodsNo?: string
    sampStyleId?: string
    sampTypeId?: string
    sizeId?: string
    styleId?: string
    technicalWriterId?: string
    technologyRequirest?: string
    updateBy?: string
    [property: string]: any
  }

  type ProofingDyeRecoveryComparisonRequestParams = Partial<ProofingDyeRecoveryComparison>

  /**
   * ProofingApplyIssuingSummaryParam
   */
  interface ProofingSummaryIssuing {
    auditorId?: string
    backChefId?: string
    barcode?: string
    beginDeliverySampDate?: string
    beginDocDate?: string
    billNo?: string
    categoryId?: string
    colorId?: string
    compId?: string
    createBy?: string
    custExceptionNumber?: string
    custId?: string
    deptId?: string
    description?: string
    developmentSigned?: string
    docStatus: string
    dyeChefId?: string
    dyeQuotedPrice?: number
    dyeingSupplierId?: string
    empId?: string
    endDeliverySampDate?: string
    endDocDate?: string
    fisOffer?: string
    fisPrinting?: string
    fontId?: string
    frontChefDiffitRatio?: number
    frontChefId?: string
    groupByField?: string[]
    id: string
    memo?: string
    menuId?: string
    proofingAssistantDiffitRatio?: number
    proofingProcessId?: string
    sampGoodsName?: string
    sampGoodsNo?: string
    sampStyleId?: string
    sampTypeId?: string
    sizeId?: string
    styleId?: string
    technicalWriterId?: string
    technologyRequirest?: string
    updateBy?: string
    [property: string]: any
  }

  type ProofingSummaryIssuingRequestParams = Partial<ProofingSummaryIssuing>

  /**
   * ProofingYieldParam
   */
  interface ProofingBackReport {
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 打样条码
     */
    barcode?: string
    /**
     * 单据日期
     */
    beginDocDate?: string
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 班次
     */
    clsId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 次品
     */
    defectiveQty?: number
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    /**
     * 员工
     */
    empId?: string
    endDocDate?: string
    /**
     * 误差
     */
    errorQty?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * 打样申请单Id
     */
    pfApplyId?: string
    /**
     * 打样发卡从表Id
     */
    pfIssuingDtlId?: string
    /**
     * 工序
     */
    procedureId?: string
    /**
     * 数量
     */
    qty?: number
    sampGoodsName?: string
    /**
     * 样品货号
     */
    sampGoodsNo?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 小组
     */
    teamId?: string
    /**
     * 基本单位
     */
    unitId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 产量性质 1->织造挡车   11->织造质检  2->染色发出 22->染色收回 24->色检  3->缝制 4->包装  31->成检 6->其它
     */
    workSection?: string
    [property: string]: any
  }
  type ProofingBackReportRequestParams = Partial<ProofingBackReport>

  interface ProofingBackProcedure {
    id: string
    masId: string
    memo: string
    procedureId: string
    procedureName: string
    seqCrossNumber: number
    tchlevelName: string
    technicalLevelId: string
    [property: string]: any
  }

  interface ProofingBackQualityDtl {
    auditTime: string
    auditorId: string
    auditorName: string
    barcode: string
    chkdtlId: string
    clsId: string
    clsName: string
    colorId: string
    colorName: string
    compId: string
    compName: string
    createBy: string
    createByName: string
    createTime: string
    defectiveQty: number
    deptId: string
    deptName: string
    docDate: string
    docStatus: string
    empId: string
    empName: string
    errorQty: number
    fontId: string
    fontName: string
    id: string
    partsId: string
    partsName: string
    pfApplyId: string
    procedureId: string
    procedureName: string
    qltItemIds: string
    qltItemNames: string
    qty: number
    repaireQty: number
    sampGoodsName: string
    sampGoodsNo: string
    sizeId: string
    sizeName: string
    sourceId: string
    styleId: string
    styleName: string
    teamId: string
    teamName: string
    unitId: string
    unitName: string
    updateBy: string
    updateByName: string
    updateTime: string
    workSection: string
    [property: string]: any
  }
  interface ProofingBackQuality {
    barcode: string
    basketNum: string
    categoryId: string
    categoryName: string
    colorId: string
    colorName: string
    compId: string
    compName: string
    custId: string
    custName: string
    defectiveQty?: number
    deliveryDate: string
    deptId: string
    deptName: string
    docStatus: string
    dtlId: string
    dyeSupplierName: string
    dyeingSupplierId: string
    empId: string
    empName: string
    fontId: string
    fontName: string
    id: string
    issuIngQty: number
    memo: string
    pfApplyBillNo: string
    pfApplyId: string
    proofingProcessId: string
    proofingProcessName: string
    proofingQty: number
    qty: number
    reportedDefectiveQty: number
    reportedQty: number
    repaireQty: number
    sampGoodsName: string
    sampGoodsNo: string
    sampTypeId: string
    sampTypeName: string
    sizeId: string
    sizeName: string
    sourceId: string
    stainCylinderNum: string
    styleId: string
    styleName: string
    unitId: string
    unitName: string
    ybackYieldDtoList: ProofingBackQualityDtl[]
    [property: string]: any
  }

  interface ProofingYieldDefective {
    id?: string
    memo?: string
    qltItemId?: string
    qty?: number
    yieldId?: string
    [property: string]: any
  }

  interface ProofingBackQualitySubmit {
    auditorId?: string
    auditorName?: string
    auditTime?: string
    barcode?: string
    chkdtlId?: string
    clsId?: string
    clsName?: string
    colorId?: string
    colorName?: string
    compId?: string
    compName?: string
    createBy?: string
    createByName?: string
    createTime?: string
    defectiveList?: ProofingYieldDefective[]
    defectiveQty?: number
    deptId?: string
    deptName?: string
    docDate?: string
    docStatus?: string
    empId?: string
    empName?: string
    errorQty?: number
    fontId?: string
    fontName?: string
    id?: string
    partsId?: string
    partsName?: string
    pfApplyId?: string
    procedureId?: string
    procedureName?: string
    qty?: number
    reworkYieldList?: ProofingYield[]
    repaireQty?: number
    rfidId?: string
    sampGoodsName?: string
    sampGoodsNo?: string
    sizeId?: string
    sizeName?: string
    sourceId?: string
    styleId?: string
    styleName?: string
    teamId?: string
    teamName?: string
    unitId?: string
    updateBy?: string
    updateByName?: string
    updateTime?: string
    weavingId?: string
    workSection?: number
    [property: string]: any
  }

  interface ProduceProcessFlow {
    auditorId?: string
    auditTime?: string
    billNo: string
    compId: string
    createBy?: string
    createTime?: string
    delIds?: string[]
    deptId: string
    description?: string
    docDate: string
    docStatus: string
    dtlList?: ProduceProcessFlowDtl[]
    id: string
    itemId: string
    nullifyId?: string
    nullifyTime?: string
    orderNo: string
    sizeCrossFlag?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type ProduceProcessFlowRequestParams = Partial<PartialArrayFields<ProduceProcessFlow>>

  interface ProduceProcessFlowDtl {
    id: string
    inheritProcessId?: string
    masId: string
    procedureId: string
    processNodesId?: string
    remark?: string
    seqNumber: number
    standardSam?: number
    standardWorkingHours?: number | null
    technicalLevelId?: string
    technicalLevelRate?: number
    procesTablesSubId?: string
    procesTablesSubName?: string
    workDesc?: string
    // 新增字段
    fisEnabled?: string // 使用 0停用 1启用(默认)
    specialColorIds?: string // 颜色专用
    specialSizeIds?: string // 尺码专用
    [property: string]: any
  }

  type ProduceProcessFlowDtlRequestParams = Partial<ProduceProcessFlowDtl>

  interface ProduceTaskBill {
    id: string
    orderId: string
    orderNo: string
    itemId: string
    itemCode: string
    itemName: string
    [property: string]: any
  }

  type ProduceTaskItem = ProduceTaskBill
  interface BaseCurrency {
    /**
     * 助记码
     */
    code?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 币种名称
     */
    name: string
    /**
     * 助记码
     */
    remark?: string
    /**
     * 启用状态：0->禁用；1->启用
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 更新时间
     */
    updateTime?: string
    [property: string]: any
  }

  type BaseCurrencyRequestParams = Partial<BaseCurrency>

  interface BaseCupSize extends BaseCurrency {}

  /**
   * AssetCateAddForm
   */
  interface PropertyCategory {
    /**
     * 编码
     */
    code?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 名称
     */
    name: string
    /**
     * 资产卡片编码前缀
     */
    prefix?: string
    /**
     * 说明
     */
    remark?: string
    /**
     * 启用状态：0->禁用；1->启用
     */
    status: string
    [property: string]: any
  }

  interface PropertyUsage {
    /**
     * 编码
     */
    code?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 名称
     */
    name: string
    /**
     * 说明
     */
    remark?: string
    /**
     * 启用状态：0->禁用；1->启用
     */
    status: string
    [property: string]: any
  }

  interface PropertyCard {
    /**
     * 分类
     */
    astCateId?: string
    /**
     * 资产状态：0->未使用；1->已使用 2->借用 3->报废
     */
    astStatus?: string
    /**
     * 用途
     */
    astUsageId?: string
    /**
     * 编码
     */
    code?: string
    /**
     * 使用公司
     */
    compId?: string
    docStatus: string
    /**
     * 使用部门
     */
    deptId?: string
    /**
     * 累加折旧
     */
    figAccumulatedDepreciation?: number
    /**
     * 折旧方法 0直线法 1双倍余额
     */
    figDepreciationMethod?: string
    /**
     * 入账日期
     */
    figEntryDate?: string
    /**
     * 净值
     */
    figNetValue?: number
    /**
     * 原值
     */
    figOriginalValue?: number
    status: string
    /**
     * 残值
     */
    figSalvageValue?: number
    /**
     * 主键id
     */
    id: string
    /**
     * 名称
     */
    name: string
    /**
     * 使用人(责任人)
     */
    patron?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 说明
     */
    remark?: string
    /**
     * 规格型号
     */
    specificationOdel?: string
    /**
     * 存放地点
     */
    storageLocation?: string
    /**
     * 主板
     */
    tclBoard?: string
    /**
     * CPU
     */
    tclCpu?: string
    /**
     * 硬盘
     */
    tclHardDisk?: string
    /**
     * 内存
     */
    tclMemory?: string
    /**
     * 显示器
     */
    tclMonitor?: string
    /**
     * 计量单位
     */
    imgUrls?: string[]
    unitId?: string
    [property: string]: any
  }

  interface PropertyDepartment {
    /**
     * 编码
     */
    code?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 名称
     */
    name?: string
    /**
     * 上级部门ID，一级部门为0
     */
    parentId?: string
    /**
     * 说明
     */
    remark?: string
    /**
     * 启用状态：0->禁用；1->启用
     */
    status?: string
    [property: string]: any
  }

  interface PropertyWarehouseRegister {
    /**
     * 资产状态：0->未使用；1->已使用 2->借用 3->报废
     */
    astStatus?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 审批状态
     */
    docStatus: string
    assetDeptId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 采购日期
     */
    purchDate?: string | null
    /**
     * 采购单号
     */
    purchOrderNo?: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 计量单位
     */
    unitId?: string
    compId?: string
    compName?: string
    billNo?: string
    assetInvRegisterDtlList?: PropertyWarehouseRegisterDtl[]
    [property: string]: any
  }

  type PropertyWarehouseRegisterRequestParams = PartialArrayFields<PropertyWarehouseRegister>
  interface PropertyWarehouseRegisterDtl {
    cateId?: string
    id?: string
    masId?: string
    memo?: string
    seqNumber: number
    purchCommodityvendor?: string
    qty?: number
    unitId?: string
    [property: string]: any
  }

  /**
   * OsType
   */
  interface OutsourceType {
    /**
     * 金额计算基数 0入库数量 1入库重量 默认0
     */
    amountCalculationRadix?: string
    /**
     * 编码
     */
    code?: string
    /**
     * 公司id
     */
    compId?: string
    createBy?: string
    createTime?: string
    createTimeStr?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 超出未调数量处理方式  0不允许 1允许
     */
    exceedLimitHandleMode?: string
    /**
     * 是否生成发卡 1:是 0否
     */
    genCardFlag?: string
    /**
     * 是否生成工序产量 1:是 0否
     */
    genYieldFlag?: string
    id: string
    /**
     * 入库数据调取模式 1->生产任务单 2->工序产量 3->发卡数据 4->外协出库
     */
    inModules?: string
    /**
     * 是否计算单件数量 0否 1是
     */
    isCalculateSingleQty?: string
    /**
     * 名称
     */
    name?: string
    /**
     * 发出数据调取模式 1->生产任务单 2->工序产量 3->发卡数据 4->库存
     */
    outModules?: string
    /**
     * 说明
     */
    remark?: string
    /**
     * 单据状态
     */
    status: string
    updateBy?: string
    updateTime?: string
    updateTimeStr?: string
    [property: string]: any
  }

  /**
   * OsOutAddForm
   */
  interface OutsourceOutBound {
    /**
     * 金额计算基数 0入库数量 1入库重量 默认0
     */
    amountCalculationRadix?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    sourceId?: string
    sourceBillNo?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 制单人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    osOutDtlList?: OutsourceOutBoundDtl[]
    /**
     * 外协类型
     */
    osTypeId?: string
    firstFrame?: string
    /**
     * 退料 0否 1是 默认0
     */
    rewindFlag?: string
    /**
     * 加工商
     */
    supplierId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 更新时间
     */
    updateTime?: string
    /**
     * 发出仓库
     */
    whId?: string
    [property: string]: any
  }

  /**
   * com.tp.future.framework.model.OsOutDtl
   *
   * OsOutDtl
   */

  type OutsourceOutBoundRequestParams = Partial<PartialArrayFields<OutsourceOutBound>>

  interface OutsourceOutBoundDtl {
    /**
     * 条码
     */
    barcode?: string
    /**
     * 筐号
     */
    basketNum?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 产品id
     */
    itemId?: string
    /**
     * 下机克重
     */
    logoutWeight?: number
    /**
     * 主表id
     */
    masId: string
    /**
     * 生产订单id
     */
    orderId?: string
    /**
     * 生产订单No
     */
    orderNo?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * 件数
     */
    pieceQty?: number
    /**
     * po序号
     */
    poNo?: string
    /**
     * 价格
     */
    price?: number
    /**
     * 数量
     */
    qty?: number
    /**
     * rfid卡号
     */
    rfidId?: string
    /**
     * 后道发卡从表id
     */
    sendDtlId: string
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 染色缸号
     */
    stainCylinderNum?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表id
     */
    taskDtlId: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 织造配比
     */
    weavingRatioId?: string
    /**
     * 重量
     */
    weight?: number
    /**
     * 产量id
     */
    yieldId?: string
    [property: string]: any
  }

  type ProduceTaskDtl = {
    amountCalculationRadix?: number
    auditorId?: string
    auditTime?: string
    barcode?: string
    basketNum?: string
    beginDocDate?: string
    billNo?: string
    colorId?: string
    compId?: string
    createBy?: string
    createTime?: string
    deptId?: string
    description?: string
    docDate?: string
    docStatus: string
    dtlFinished?: number
    endDocDate?: string
    famt?: number
    fontId?: string
    id: string
    itemId: string
    itemName?: string
    logoutWeight?: number
    masId: string
    nullifyId?: string
    nullifyTime?: string
    orderId?: string
    orderNo?: string
    osTypeId?: string
    partsId?: string
    pieceQty?: number
    poNo?: string
    price?: number
    prodOrderNo?: string
    qty?: number
    rewindFlag?: number
    rfidId?: string
    seqCrossNumber: number
    sizeId?: string
    stainCylinderNum?: string
    styleId?: string
    supplierId?: string
    taskDtlId: string
    sendDtlId: string
    taskId: string
    unitId?: string
    updateBy?: string
    updateTime?: string
    weavingRatioId?: string
    weight?: number
    whId?: string
    yieldId?: string
    [property: string]: any
  }

  /**
   * OsInDtlAddParam
   */
  interface OutsourceInBound {
    auditorId?: string
    auditTime?: string
    billNo?: string
    compId?: string
    createBy?: string
    createTime?: string
    sourceId?: string
    sourceBillNo?: string
    deptId?: string
    description?: string
    docDate?: string
    docStatus: string
    genCardFlag?: number | string
    genYieldFlag?: number | string
    id: string
    itemTypeId?: string
    nullifyId?: string
    nullifyTime?: string
    osInDtlList?: OutsourceInBoundDtl[]
    osTypeId?: string
    processTableId?: string
    rewindFlag?: string
    sourceBillNo?: string
    sourceId?: string
    supplierId?: string
    updateBy?: string
    updateTime?: string
    whCodeId?: string
    [property: string]: any
  }

  type OutsourceInBoundRequestParams = Partial<PartialArrayFields<OutsourceInBound>>

  /**
   * OsInDtl
   */
  interface OutsourceInBoundDtl {
    barcode?: string
    basketNum?: string
    colorId?: string
    famt?: number
    fontId?: string
    id?: string
    itemId?: string
    logoutWeight?: number
    masId?: string
    osOutDtlId?: string
    seqCrossNumber: number
    partsId?: string
    pieceQty?: number
    poNo?: string
    price?: number
    prodOrderId?: string
    qty?: number
    rfidId?: string
    sendDtlId?: string
    sizeId?: string
    stainCylinderNum?: string
    styleId?: string
    taskDtlId?: string
    unitId?: string
    weavingRatioId?: string
    weight?: number
    yieldId?: string
    [property: string]: any
  }

  interface SystemItemType {
    id: string
    code?: string
    name: string
    attriCode?: string
    attriName?: string
  }

  interface OutsourceOutBoundRecord extends OutsourceOutBoundDtl {
    alreadyWithdrawnQty: number
    emitQty: number
    notRetrievedQty: number
    thisRecallQty: number
  }
  /**
   * StoreOtherInAddForm
   */
  interface WarehouseInBoundOther {
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 描述
     */
    description?: string
    detailDtoList?: WarehouseInBoundOtherDtl[]
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    /**
     * 入库类型
     */
    inTypeId?: string
    sizeCrossMap?: MaterialSizeCrossMap
    sizeCrossData?: WarehouseInBoundOtherDtlRequestParams[]
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 更新人
     */
    updateBy?: string
    /**
     * 更新时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    [property: string]: any
  }

  type WarehouseInBoundOtherRequestParams = PartialArrayFields<WarehouseInBoundOther> & {
    sizeDirection?: '0' | '1'
  }

  type WarehouseInBoundOtherDtlRequestParams = Partial<WarehouseInBoundOtherDtl> & {
    seqCrossNumber: number
  }
  /**
   * com.tp.future.framework.model.StoreOtherInDtl
   *
   * StoreOtherInDtl
   */
  interface WarehouseInBoundOtherDtl {
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    prodOrderId?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 产品id
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 物料供应商
     */
    materialSupplierId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 入库数量
     */
    qty?: number
    /**
     * 序号
     */
    seqCrossNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * StoreOtherOutAddForm
   */
  interface WarehouseOutBoundOther {
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 单据状态
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    sizeCrossMap?: MaterialSizeCrossMap
    sizeCrossData?: WarehouseOutBoundOtherDtlRequestParams[]
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    otherOutDtlDtoList?: WarehouseOutBoundOtherDtl[]
    /**
     * 出库类型
     */
    outTypeId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whCodeid?: string
    [property: string]: any
  }

  type WarehouseOutBoundOtherRequestParams = PartialArrayFields<WarehouseOutBoundOther>

  /**
   * com.tp.future.framework.model.StoreOtherOutDtl
   *
   * StoreOtherOutDtl
   */

  type WarehouseOutBoundOtherDtlRequestParams = Partial<WarehouseOutBoundOtherDtl> & {
    seqCrossNumber: number
  }
  interface WarehouseOutBoundOtherDtl {
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 产品id
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 物料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * po号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 入库数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 库位
     */
    whLcId?: string
    [property: string]: any
  }

  type ItemProperty = 'color' | 'size' | 'spef' | 'batch' | 'style' | 'font' | 'style' | 'twist'

  /**
   * AssetAcceptApprovalAddForm
   */
  interface PropertyReceive {
    /**
     * 领用日期
     */
    acceptDate?: string
    /**
     * 领用单号
     */
    acceptNo?: string
    /**
     * 申请部门
     */
    assetDeptId?: string
    /**
     * 领用用途
     */
    astUsageId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 资产卡片id
     */
    // cardIds: string[]
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 制单人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    dtlList?: PropertyReceiveDtl[]
    id: string
    /**
     * 存放位置
     */
    otrStorageLocation?: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type PropertyReceiveRequestParams = Partial<PartialArrayFields<PropertyReceive>>

  /**
   * com.tp.future.financial.model.AssetAcceptApprovalDtl
   *
   * AssetAcceptApprovalDtl
   */
  interface PropertyReceiveDtl {
    cateId?: string
    cateName?: string
    id?: string
    masId?: string
    memo?: string
    qty?: number
    seqCrossNumber: number
    [property: string]: any
  }

  /**
   * AssetInternalDeployAddForm
   */
  interface PropertyInternalDeploy {
    /**
     * 调拨日期
     */
    acceptDate?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 资产卡片id
     */
    cardIds: string[]
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 制单人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 申请人
     */
    deployApplicants?: string
    /**
     * 调入部门
     */
    deployInDeptId?: string
    /**
     * 调拨单号
     */
    deployNo?: string
    /**
     * 调出部门
     */
    deployOutDeptId?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    deployDate: string
    id: string
    /**
     * 存放位置
     */
    otrStorageLocation?: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * AssetLendAddForm
   */
  interface PropertyBorrow {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 资产卡片id
     */
    cardIds: string[]
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 制单人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 紧急程序 0->低 1->中 2->高
     */
    emergencyProcedures?: string
    /**
     * 预计归还日期
     */
    expectedRevertDate?: string
    id: string
    /**
     * 借用人
     */
    lendApplicants?: string
    /**
     * 借用日期
     */
    lendDate?: string
    /**
     * 借用部门
     */
    lendDeptId?: string
    /**
     * 借用单号
     */
    lendNo?: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * AssetMaintenanceRecordsDeployForm
   */
  interface PropertyMaintainRecord {
    /**
     * 验收日期
     */
    acceptanceDate?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 资产卡片id
     */
    cardIds: string[]
    /**
     * 验收人
     */
    checker?: string
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 制单人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 故障现象
     */
    defectivePhenomenon?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 紧急程序 0->低 1->中 2->高
     */
    emergencyProcedures?: string
    id: string
    /**
     * 维修日期
     */
    lendDate?: string
    /**
     * 报修部门
     */
    lendDeptId?: string
    /**
     * 维修单号
     */
    lendNo?: string
    /**
     * 发生时间
     */
    occurrenceDate?: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 报修人
     */
    repairApplicants?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * AssetScrappedRecordsDeployAddForm
   */
  interface PropertyScrape {
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 资产卡片id
     */
    cardIds: string[]
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 制单人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 处置方式
     */
    disposalModel?: string
    /**
     * 审核状态
     */
    docStatus: string
    id: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 报废日期
     */
    scrappedDate?: string
    /**
     * 报废部门
     */
    scrappedDeptId?: string
    /**
     * 报废执行人
     */
    scrappedExecutors?: string
    /**
     * 报废单号
     */
    scrappedNo?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * AssetInspectsRecordsDeployAddForm
   */
  interface PropertyPollingRecord {
    /**
     * 异常发现描述
     */
    abnormalDescription?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 资产卡片id
     */
    cardIds: string[]
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 完成时间
     */
    completionTime?: string
    /**
     * 制单人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    id: string
    /**
     * 巡检人
     */
    inspector?: string
    /**
     * 周期类型(0日/1周/2月/3年)
     */
    planCycleType?: string
    /**
     * 截至日期
     */
    planEndDate?: string
    /**
     * 巡检计划单号
     */
    planOrderNo?: string
    /**
     * 计划开始日期
     */
    planStartDate?: string
    /**
     * 异常处理措施
     */
    prctExceptionMeasures?: string
    /**
     * 处理责任人
     */
    prctHandlingPerson?: string
    /**
     * 实际巡检时间
     */
    rcdPhyDate?: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 复核人
     */
    reviewersPerson?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * StoreDeliverAddForm
   */
  interface WarehouseOutBoundDeliver {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 客户
     */
    custId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    masId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 入库类型
     */
    outinTypeId?: string
    /**
     * 尺码横排*数据
     */
    sizeCrossData?: WarehouseOutBoundDeliverDtl[]
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag?: string
    /**
     * 尺码横排*尺码
     */
    sizeCrossMap?: MaterialSizeCrossMap
    /**
     * 业务类型
     */
    sizeCrossType?: number
    storeDeliverDtlDtoList?: WarehouseOutBoundDeliverDtl[]
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whId?: string
    [property: string]: any
  }

  type WarehouseOutBoundDeliverRequestParams = PartialArrayFields<WarehouseOutBoundDeliver>

  /**
   * com.tp.future.warehouse.model.StoreDeliverDtl
   *
   * StoreDeliverDtl
   */
  interface WarehouseOutBoundDeliverDtl {
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 产品id
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 入库数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * StoreDeliverReturensAddForm
   */
  interface WarehouseInBoundDeliverReturns {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 客户
     */
    custId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    masId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 入库类型
     */
    outinTypeId?: string
    /**
     * 尺码横排*数据
     */
    sizeCrossData?: WarehouseInBoundDeliverReturnsDtl[]
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag?: string
    /**
     * 尺码横排*尺码
     */
    sizeCrossMap?: MaterialSizeCrossMap
    /**
     * 业务类型
     */
    sizeCrossType?: number
    storeDeliverReturensDtlDtos?: WarehouseInBoundDeliverReturnsDtl[]
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whId?: string
    [property: string]: any
  }

  type WarehouseInBoundDeliverReturnsRequestParams =
    PartialArrayFields<WarehouseInBoundDeliverReturns>

  /**
   * com.tp.future.warehouse.model.StoreDeliverReturensDtl
   *
   * StoreDeliverReturensDtl
   */
  interface WarehouseInBoundDeliverReturnsDtl {
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 产品id
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 入库数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * StorePurchInvAddForm
   */
  interface WarehouseInBoundPurchase {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    /**
     * 入库类型
     */
    inTypeId?: string
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    masId?: string
    /**
     * 供应商
     */
    materialSupplierId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 尺码横排*数据
     */
    sizeCrossData?: WarehouseInBoundPurchaseDtl[]
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag?: string
    /**
     * 尺码横排*尺码
     */
    sizeCrossMap?: MapString
    /**
     * 业务类型
     */
    sizeCrossType?: number
    storePurchInvDtlList?: WarehouseInBoundPurchaseDtl[]
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    [property: string]: any
  }

  type WarehouseInBoundPurchaseRequestParams = PartialArrayFields<WarehouseInBoundPurchase>

  /**
   * com.tp.future.warehouse.model.StorePurchInvDtl
   *
   * StorePurchInvDtl
   */
  interface WarehouseInBoundPurchaseDtl {
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 产品id
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 入库数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * StorePurchReturensAddFrom
   */
  interface WarehouseOutBoundPurchaseReturns {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    /**
     * 入库类型
     */
    inTypeId?: string
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    masId?: string
    /**
     * 供应商
     */
    materialSupplierId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 尺码横排*数据
     */
    sizeCrossData?: WarehouseOutBoundPurchaseReturnsDtl[]
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag?: string
    /**
     * 尺码横排*尺码
     */
    sizeCrossMap?: MaterialSizeCrossMap
    /**
     * 业务类型
     */
    sizeCrossType?: number
    storePurchReturensDtlDtoList?: WarehouseOutBoundPurchaseReturnsDtl[]
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    [property: string]: any
  }

  type WarehouseOutBoundPurchaseReturnsRequestParams =
    PartialArrayFields<WarehouseOutBoundPurchaseReturns>

  /**
   * com.tp.future.warehouse.model.StorePurchReturensDtl
   *
   * StorePurchReturensDtl
   */
  interface WarehouseOutBoundPurchaseReturnsDtl {
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 产品id
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 入库数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * StoreWorkshopPickupAddForm
   */
  interface WarehouseOutBoundWorkshopPickup {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    masId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 入库类型
     */
    outinTypeId?: string
    /**
     * 领用部门
     */
    rcvDeptId?: string
    /**
     * 尺码横排*数据
     */
    sizeCrossData?: WarehouseOutBoundWorkshopPickupDtl[]
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag?: string
    /**
     * 尺码横排*尺码
     */
    sizeCrossMap?: MaterialSizeCrossMap
    /**
     * 业务类型
     */
    sizeCrossType?: number
    storeWorkshopPickupDtlDtoList?: WarehouseOutBoundWorkshopPickupDtl[]
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whId?: string
    [property: string]: any
  }

  type WarehouseOutBoundWorkshopPickupRequestParams =
    PartialArrayFields<WarehouseOutBoundWorkshopPickup>

  /**
   * com.tp.future.warehouse.model.StoreWorkshopPickupDtl
   *
   * StoreWorkshopPickupDtl
   */
  interface WarehouseOutBoundWorkshopPickupDtl {
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 产品id
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 入库数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * StoreWorkshopRejectionAddForm
   */
  interface WarehouseInBoundWorkshopRejection {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    masId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 入库类型
     */
    outinTypeId?: string
    /**
     * 退料部门
     */
    rcvDeptId?: string
    /**
     * 尺码横排*数据
     */
    sizeCrossData?: WarehouseInBoundWorkshopRejectionDtl[]
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag?: string
    /**
     * 尺码横排*尺码
     */
    sizeCrossMap?: MaterialSizeCrossMap
    /**
     * 业务类型
     */
    sizeCrossType?: number
    storeWorkshopRejectionDtlDtos?: WarehouseInBoundWorkshopRejectionDtl[]
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whId?: string
    [property: string]: any
  }

  type WarehouseInBoundWorkshopRejectionRequestParams =
    PartialArrayFields<WarehouseInBoundWorkshopRejection>

  /**
   * com.tp.future.warehouse.model.StoreWorkshopRejectionDtl
   *
   * StoreWorkshopRejectionDtl
   */
  interface WarehouseInBoundWorkshopRejectionDtl {
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 产品id
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 入库数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * OsOrderAddForm
   */
  interface OutsourceOrder {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 制单人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    osOrderDtlList?: OutsourceOrderDtl[]
    /**
     * 外协类型
     */
    osTypeId?: string
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 加工商
     */
    supplierId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 更新时间
     */
    updateTime?: string
    [property: string]: any
  }

  type OutsourceOrderRequestParams = Partial<PartialArrayFields<OutsourceOrder>>

  /**
   * com.tp.future.framework.model.OutsourceOrderDtl
   *
   * OutsourceOrderDtl
   */
  interface OutsourceOrderDtl {
    /**
     * 框号
     */
    basketNum?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键ID
     */
    id?: string
    /**
     * 产品id
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * po号
     */
    poNo?: string
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * rfid卡号
     */
    rfidId?: string
    /**
     * 后道发卡从表id
     */
    sendDtlId?: string
    seqCrossNumber: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 来源单据号
     */
    sourceBillNo?: string
    /**
     * 来源Id
     */
    sourceId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表id
     */
    taskDtlId?: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * StoreChannelInAddForm
   */
  interface WarehouseInBoundDeploy {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    masId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 入库类型
     */
    outinTypeId?: string
    /**
     * 尺码横排*数据
     */
    sizeCrossData?: WarehouseInBoundDeployDtl[]
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag?: string
    /**
     * 尺码横排*尺码
     */
    sizeCrossMap?: MaterialSizeCrossMap
    /**
     * 业务类型
     */
    sizeCrossType?: number
    storeChannelInDtlDtos?: WarehouseInBoundDeployDtl[]
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    /**
     * 发出仓库
     */
    whId?: string
    [property: string]: any
  }

  type WarehouseInBoundDeployRequestParams = PartialArrayFields<WarehouseInBoundDeploy>

  /**
   * com.tp.future.warehouse.model.StoreChannelInDtl
   *
   * StoreChannelInDtl
   */
  interface WarehouseInBoundDeployDtl {
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 产品id
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 入库数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * StoreChannelOutAddForm
   */
  interface WarehouseOutBoundDeploy {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    masId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 入库类型
     */
    outinTypeId?: string
    /**
     * 尺码横排*数据
     */
    sizeCrossData?: WarehouseOutBoundDeployDtl[]
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag?: string
    /**
     * 尺码横排*尺码
     */
    sizeCrossMap?: MaterialSizeCrossMap
    /**
     * 业务类型
     */
    sizeCrossType?: number
    storeChannelOutDtlDtos?: WarehouseOutBoundDeployDtl[]
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    /**
     * 发出仓库
     */
    whId?: string
    [property: string]: any
  }

  type WarehouseOutBoundDeployRequestParams = PartialArrayFields<WarehouseOutBoundDeploy>

  /**
   * com.tp.future.warehouse.model.StoreChannelOutDtl
   *
   * StoreChannelOutDtl
   */
  interface WarehouseOutBoundDeployDtl {
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 产品id
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 入库数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * OsProcessingPriceAddForm
   */
  interface OutsourceProcessingPrice {
    /**
     * 单据号
     */
    billNo: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    docStatus: string
    id: string
    /**
     * 产品
     */
    itemId?: string
    /**
     * 明细列表
     */
    osProcessingPriceDtlDtos?: OutsourceProcessingPriceDtl[]
    /**
     * OS类型
     */
    osTypeId?: string
    /**
     * 生产订单
     */
    prodOrderId?: string
    /**
     * section_type
     */
    sectionType?: number
    /**
     * 加工商
     */
    supplierId?: string
    /**
     * 工价属性
     */
    workPriceAttri?: string
    [property: string]: any
  }

  type OutsourceProcessingPriceRequestParams = PartialArrayFields<OutsourceProcessingPrice>

  /**
   * com.tp.future.warehouse.model.OsProcessingPriceDtl
   *
   * OsProcessingPriceDtl
   */
  interface OutsourceProcessingPriceDtl {
    /**
     * 主键id
     */
    id?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 生产工序
     */
    procedureId?: string
    /**
     * OS单价
     */
    processingPrice?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    [property: string]: any
  }

  /**
   * ProdFinishedPductAddForm
   */
  interface WarehouseInBoundFinishedProduct {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 单据状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    /**
     * 主键ID
     */
    id: string
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    masId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 明细列表
     */
    prodFinishedPductDtlAddForms?: WarehouseInBoundFinishedProductDtl[]
    /**
     * 尺码横排*数据
     */
    sizeCrossData?: WarehouseInBoundFinishedProductDtl[]
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag?: string
    /**
     * 尺码横排*尺码
     */
    sizeCrossMap?: MaterialSizeCrossMap
    /**
     * 业务类型
     */
    sizeCrossType?: number
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    [property: string]: any
  }

  type WarehouseInBoundFinishedProductRequestParams =
    PartialArrayFields<WarehouseInBoundFinishedProduct>

  /**
   * com.tp.future.warehouse.model.ProdFinishedPductDtl
   *
   * ProdFinishedPductDtl
   */
  interface WarehouseInBoundFinishedProductDtl {
    /**
     * 金额
     */
    amount?: number
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键ID
     */
    id?: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 订单号
     */
    orderNo?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 数量
     */
    qty?: number
    /**
     * 销售订单从表ID
     */
    saleDtlId?: string
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 基本单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * ProdFinishedPductParam
   */
  interface WarehouseInBoundFinishedProductSaleOrderRecord {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 单据日期
     */
    beginDocDate?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核记录id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据状态 0->未生效 1->审核中 2->已生效
     */
    docStatus?: string
    /**
     * 单据日期
     */
    endDocDate?: string
    /**
     * 主键ID
     */
    id: string
    masId?: string
    /**
     * 菜单ID
     */
    menuId?: string
    /**
     * 订单号
     */
    orderNo?: string
    whCodeId?: string
    [property: string]: any
  }

  /**
   * OsMaterialOrderAddForm
   */
  interface OutsourceMaterialOrder {
    /**
     * 单据号
     */
    billNo: string
    /**
     * 发料组织
     */
    compId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    docStatus: string
    /**
     * 从表数据
     */
    dtlList?: OutsourceMaterialOrderDtl[]
    id: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * OS类型
     */
    osMaterialTypeId?: string
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 加工商
     */
    supplierId?: string
    [property: string]: any
  }

  type OutsourceMaterialOrderRequestParams = PartialArrayFields<OutsourceMaterialOrder>

  /**
   * OS物料订单_生产任务单
   *
   * OsMaterialOrderDtl
   */
  interface OutsourceMaterialOrderDtl {
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表id
     */
    taskDtlId?: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * OsMaterialInAddForm
   */
  interface OutsourceInBoundMaterial {
    /**
     * 单据号
     */
    billNo: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    docStatus: string
    /**
     * 明细列表
     */
    dtlList?: OutsourceInBoundMaterialDtl[]
    /**
     * 主键id
     */
    id: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * OS类型
     */
    osMaterialTypeId?: string
    /**
     * 加工商
     */
    supplierId?: string
    /**
     * 收货仓库
     */
    whCodeId?: string
    [property: string]: any
  }

  type OutsourceInBoundMaterialRequestParams = PartialArrayFields<OutsourceInBoundMaterial>

  /**
   * com.tp.future.warehouse.model.OsMaterialInDtl
   *
   * OsMaterialInDtl
   */
  interface OutsourceInBoundMaterialDtl {
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 主键id
     */
    id?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 物料颜色
     */
    materialColorId?: string
    /**
     * 物料Id
     */
    materialItemId?: string
    /**
     * 物料供应商
     */
    materialSupplierId?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 规格
     */
    spefId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 物料单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * OsMaterialOutAddForm
   */
  interface OutsourceOutBoundMaterial {
    /**
     * 单据号
     */
    billNo: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 明细列表
     */
    docStatus: string
    dtlList?: OutsourceOutBoundMaterialDtl[]
    /**
     * 主键id
     */
    id: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * OS类型
     */
    osMaterialTypeId?: string
    /**
     * 加工商
     */
    supplierId?: string
    /**
     * 发出仓库
     */
    whId?: string
    [property: string]: any
  }

  type OutsourceOutBoundMaterialRequestParams = PartialArrayFields<OutsourceOutBoundMaterial>

  /**
   * com.tp.future.warehouse.model.OsMaterialOutDtl
   *
   * OsMaterialOutDtl
   */
  interface OutsourceOutBoundMaterialDtl {
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 主键id
     */
    id?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 物料颜色
     */
    materialColorId?: string
    /**
     * 物料Id
     */
    materialItemId?: string
    /**
     * 物料供应商
     */
    materialSupplierId?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 规格
     */
    spefId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 物料单位
     */
    unitId?: string
    [property: string]: any
  }

  type BillType = {
    documentId: string
    documentName: string
  }

  /**
   * MaterialBarcodeGenerateUpParam
   */
  interface WarehouseMaterialBarcodeSource {
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 单据日期
     */
    beginDocDate?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 完成状态
     */
    docStatus: string
    id: string
    /**
     * 单据类型
     */
    documentId: string
    /**
     * 单据日期
     */
    endDocDate?: string
    /**
     * 产品编码
     */
    itemId?: string
    /**
     * 物料名称
     */
    itemName?: string
    /**
     * 产品类型
     */
    itemTypeId: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 生产订单
     */
    prodOrderNo?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 来源单据号
     */
    upSourceBillNo?: string
    [property: string]: any
  }

  /**
   * MaterialBarcodeGenerate
   */
  interface WarehouseMaterialBarcodeRequestParams {
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键ID
     */
    id?: string
    /**
     * 产品/物料ID
     */
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 打印次数
     */
    printCount?: number
    /**
     * 是否打印 0未打印 1已打印
     */
    printStatus?: boolean
    /**
     * 打印时间
     */
    printTime?: string
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 单码数量
     */
    singleBarcodeQty?: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表id
     */
    taskDtlId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 来源单据号
     */
    upSourceBillNo?: string
    /**
     * 来源单据日期
     */
    upSourceDocDate?: string
    /**
     * 上游数据ID
     */
    upSourceId?: string
    /**
     * 存放库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * MaterialBarcodeGenerateParam
   */
  interface WarehouseMaterialBarcode {
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 产品/物料ID
     */
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 是否打印 0未打印 1已打印
     */
    printStatus?: boolean
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表id
     */
    taskDtlId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 来源单据号
     */
    upSourceBillNo?: string
    /**
     * 来源单据日期
     */
    upSourceDocDate?: string
    /**
     * 存放库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * StoreLocationInboundParam
   */
  interface WarehouseLocationInBoundRecord {
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 单据日期
     */
    beginDocDate?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 单据日期
     */
    endDocDate?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 产品/物料ID
     */
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表id
     */
    taskDtlId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 入库库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * StoreLocationOutboundParam
   */
  interface WarehouseLocationOutBoundRecord {
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 出库日期
     */
    docDate?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 产品/物料ID
     */
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表id
     */
    taskDtlId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 出库库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * StoreLocationAdjustParam
   */
  interface WarehouseLocationDeployRecord {
    /**
     * 调整后库位
     */
    afterLcId?: string
    /**
     * 物料条码
     */
    barcode?: string
    /**
     * 调整前库位
     */
    beforeLcId?: string
    /**
     * 单据日期
     */
    beginDocDate?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 单据日期
     */
    endDocDate?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 任务单从表id
     */
    taskDtlId?: string
    [property: string]: any
  }

  /**
   * ReportOsOutParam
   */
  interface OutsourceOrderOutBoundVerify {
    /**
     * 单据日期
     */
    beginDocDate?: string
    /**
     * 出库开始时间
     */
    beginOutDate?: string
    /**
     * 入库单据号
     */
    billNo: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司名称
     */
    compId?: string
    /**
     * 制单部门名称
     */
    deptId?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 单据日期
     */
    endDocDate?: string
    /**
     * 出库结束时间
     */
    endOutDate?: string
    id: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 分组字段
     */
    groupByField?: string[]
    /**
     * 产品/物料ID
     */
    itemId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 生产订单
     */
    prodOrderNo?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 来源单据号
     */
    sourceBillNo?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 供应商
     */
    supplierId?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    /**
     * 发出仓库
     */
    whId?: string
    [property: string]: any
  }

  /**
   * ReportOsOutParam
   */
  interface OutsourceOrderInBoundVerify {
    /**
     * 单据日期
     */
    beginDocDate?: string
    /**
     * 出库开始时间
     */
    beginOutDate?: string
    /**
     * 入库单据号
     */
    billNo?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司名称
     */
    compId?: string
    /**
     * 制单部门名称
     */
    deptId?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 单据日期
     */
    endDocDate?: string
    /**
     * 出库结束时间
     */
    endOutDate?: string
    id: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 分组字段
     */
    groupByField?: string[]
    /**
     * 产品/物料ID
     */
    itemId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 生产订单
     */
    prodOrderNo?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 来源单据号
     */
    sourceBillNo?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 供应商
     */
    supplierId?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    /**
     * 发出仓库
     */
    whId?: string
    [property: string]: any
  }

  /**
   * ReportOsOutParam
   */
  interface OutsourceInBoundOutBoundVerify {
    /**
     * 单据日期
     */
    beginDocDate?: string
    /**
     * 出库开始时间
     */
    beginOutDate?: string
    /**
     * 入库单据号
     */
    billNo?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司名称
     */
    compId?: string
    /**
     * 制单部门名称
     */
    deptId?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 单据日期
     */
    endDocDate?: string
    /**
     * 出库结束时间
     */
    endOutDate?: string
    id: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 分组字段
     */
    groupByField?: string[]
    /**
     * 产品/物料ID
     */
    itemId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 生产订单
     */
    prodOrderNo?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 来源单据号
     */
    sourceBillNo?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 供应商
     */
    supplierId?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    /**
     * 发出仓库
     */
    whId?: string
    [property: string]: any
  }

  /**
   * OsIncomingFabricationType
   */
  interface OutsourceIncomingMaterialProcessingType {
    /**
     * 来料订单单据前缀
     */
    billPrex?: string
    /**
     * 编码
     */
    code?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 制单人
     */
    createBy?: string
    /**
     * 制单时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 名称
     */
    name: string
    /**
     * 说明
     */
    remark?: string
    /**
     * 单据状态
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * OsIncomingFabricationOrderAddForm
   */
  interface OutsourceIncomingMaterialProcessingOrder {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 客户
     */
    custId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    orderList?: OutsourceIncomingMaterialProcessingOrderDtl[]
    requireList?: OutsourceIncomingMaterialProcessingOrderMaterialDtl[]
    /**
     * 来料加工类型
     */
    osIncomingFabricationTypeId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * com.tp.future.warehouse.model.OsIncomingFabricationOrder
   *
   * OsIncomingFabricationOrder
   */
  interface OutsourceIncomingMaterialProcessingOrderDtl {
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  interface OutsourceIncomingMaterialProcessingOrderMaterialDtl {
    batchId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 主表ID
     */
    masId?: string
    materialColorId?: string
    materialItemId?: string
    materialSupplierId?: string
    memo?: string
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    spefId?: string
    twistId?: string
    unitId?: string
    weight?: number
    [property: string]: any
  }

  type OutsourceIncomingMaterialProcessingOrderRequestParams =
    PartialArrayFields<OutsourceIncomingMaterialProcessingOrder>

  /**
   * OsIncomingFabricationOutAddForm
   */
  interface OutsourceIncomingMaterialProcessingInBound {
    /**
     * 单据编号
     */
    billNo?: string
    /**
     * 客户ID
     */
    custId?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 单据状态
     */
    docStatus: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 物料类型ID
     */
    itemTypeId?: string
    /**
     * 库位ID
     */
    locationId?: string
    /**
     * OS来料加工类型ID
     */
    osIncomingFabricationTypeId?: string
    outDtlList?: OutsourceIncomingMaterialProcessingInBoundDtl[]
    /**
     * 备注
     */
    remark?: string
    /**
     * 仓库ID
     */
    warehouseId?: string
    [property: string]: any
  }

  type OutsourceIncomingMaterialProcessingInBoundRequestParams =
    PartialArrayFields<OutsourceIncomingMaterialProcessingInBound>

  /**
   * com.tp.future.warehouse.model.OsIncomingFabricationOutDtl
   *
   * OsIncomingFabricationOutDtl
   */
  interface OutsourceIncomingMaterialProcessingInBoundDtl {
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 物料加工订单Id
     */
    osIncomingFabricationOrderId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * OsIncomingFabricationInAddForm
   */
  interface OutsourceIncomingMaterialProcessingOutBound {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 客户
     */
    custId?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 主键id
     */
    id: string
    inDtlList?: OutsourceIncomingMaterialProcessingOutBoundDtl[]
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 来料加工类型
     */
    osIncomingFabricationTypeId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type OutsourceIncomingMaterialProcessingOutBoundRequestParams =
    PartialArrayFields<OutsourceIncomingMaterialProcessingOutBound>

  /**
   * com.tp.future.warehouse.model.OsIncomingFabricationInDtl
   *
   * OsIncomingFabricationInDtl
   */
  interface OutsourceIncomingMaterialProcessingOutBoundDtl {
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 物料颜色
     */
    materialColorId?: string
    /**
     * 物料Id
     */
    materialItemId?: string
    /**
     * 物料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 物料加工订单Id
     */
    osIncomingFabricationOrderId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 规格
     */
    spefId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 物料单位
     */
    unitId?: string
    /**
     * 重量
     */
    weight?: number
    [property: string]: any
  }

  /**
   * BaseNotice
   */
  interface SystemNotification {
    /**
     * 公告内容
     */
    content?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 公告结束时间
     */
    endTime?: string
    id: string
    /**
     * 公告开始时间
     */
    startTime?: string
    /**
     * 公告状态
     */
    status: string
    /**
     * 标题
     */
    title?: string
    [property: string]: any
  }

  /**
   * ChannelOutAndInCheckParam
   */
  interface WarehouseDeployInBoundOutBoundVerify {
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 单据开始日期
     */
    beginDocDate?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 单据结束日期
     */
    endDocDate?: string
    /**
     * 提字色
     */
    fontId?: string
    id: string
    /**
     * 产品编码
     */
    itemCode?: string
    itemTypeId?: string
    /**
     * 供应商
     */
    materialSupplierId?: string
    /**
     * 生产单号
     */
    prodOrderId?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 接受仓库
     */
    whCodeId?: string
    /**
     * 发出仓库
     */
    whId?: string
    [property: string]: any
  }

  /**
   * WorkOrder
   */
  interface WorkOrder {
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 工单号
     */
    billNo?: string
    /**
     * 审核记录
     */
    chkdtlId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 日期
     */
    docDate?: string
    /**
     * 反馈说明
     */
    feedbackDespt?: string
    /**
     * 反馈人
     */
    feedbackPerson?: string
    /**
     * 反馈时间
     */
    feedbackTime?: string
    id: string
    /**
     * 图片信息列表
     */
    imgUrls?: string[]
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    uploadUrl?: string
    /**
     * 工单说明
     */
    orderDespt?: string
    /**
     * 工单状态 0->未处理 1->处理中 2->已处理
     */
    orderStatus: string
    /**
     * 标题
     */
    orderTitle?: string
    /**
     * 更新人
     */
    updateBy?: string
    /**
     * 更新时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * SysLoginLog
   */
  interface SystemLoginLog {
    /**
     * 退出时间
     */
    exitTime?: string
    id: string
    /**
     * 登录账号
     */
    loginAccount?: string
    /**
     * 登录ip
     */
    loginIp?: string
    /**
     * 登录时间
     */
    loginTime?: string
    /**
     * 操作方法
     */
    logName?: string
    [property: string]: any
  }

  type WarehouseStockInitialRequestParams = PartialArrayFields<WarehouseStockInitial>

  /**
   * AssetIniAddForm
   */
  interface WarehouseStockInitial {
    id: string
    approvalChkMode?: string
    approvalStepId?: string
    /**
     * 申请部门
     */
    assetDeptId?: string
    assetIniDtlList?: WarehouseStockInitialDtl[]
    auditorId?: string
    auditReferrerId?: string
    auditTime?: string
    chkdtlId?: string
    docStatus: string
    /**
     * 所属组织
     */
    compId?: string
    createBy?: string
    createTime?: string
    /**
     * 说明
     */
    description?: string
    nullifyId?: string
    nullifyTime?: string
    /**
     * 采购日期
     */
    purchDate?: string
    /**
     * 采购单号
     */
    purchOrderNo?: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  /**
   * com.tp.future.framework.model.AssetIniDtl
   *
   * AssetIniDtl
   */
  interface WarehouseStockInitialDtl {
    /**
     * 资产类别
     */
    cateId?: string
    id: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 入库数量
     */
    qty?: number
    seqCrossNumber: number
    /**
     * 计量单位
     */
    unitId?: string
    [property: string]: any
  }

  interface PropertyStock {
    /**
     * 结存
     */
    balanceQty?: number
    /**
     * 期初数量
     */
    beginningPeriodQty?: number
    /**
     * 资产类别
     */
    cateId: string
    cateName?: string
    id: string
    /**
     * 所属组织
     */
    compName?: string
    /**
     * 出库数量
     */
    outboundQty?: number
    /**
     * 入库数量
     */
    storeQty?: number
    [property: string]: any
  }

  /**
   * SysDocPrefixAddForm
   */
  interface SysDocPrefix {
    approvalChkMode?: string
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据开始日期
     */
    beginDocDate?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审批
     */
    chkdtlId?: string
    /**
     * 制单组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    dtlList?: SysDocPrefixDtl[]
    /**
     * 单据结束日期
     */
    endDocDate?: string
    id: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type SysDocPrefixRequestParams = Partial<PartialArrayFields<SysDocPrefix>>

  /**
   * com.tp.future.framework.model.SysDocPrefixDtl
   *
   * SysDocPrefixDtl
   */
  interface SysDocPrefixDtl {
    /**
     * 所属公司
     */
    compId?: string
    compName?: string
    id?: string
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 前缀
     */
    prefixHead?: string
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    [property: string]: any
  }

  /**
   * ProdWeavingSchedulingAddForm
   */
  interface ProduceScheduling {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 排单单号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 下单组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 订单交货日期
     */
    deliveryDate?: string
    /**
     * 下单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    dtlList?: ProduceSchedulingDtl[]
    sizeCrossData?: ProduceSchedulingDtl[]
    sizeCrossMap?: KeyValuePair
    /**
     * 生产结束日期
     */
    endDate: string
    /**
     * 主键id
     */
    id: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 生产组织
     */
    prodCompId: string
    /**
     * 生产部门
     */
    prodDeptId: string
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 生产类型
     */
    prodType?: number
    /**
     * 生产开始日期
     */
    startDate: string
    /**
     * 任务单表Id
     */
    taskId: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type ProduceSchedulingRequestParams = Partial<PartialArrayFields<ProduceScheduling>>

  type ProduceSchedulingDtlTransformed = ProduceSchedulingDtl & {
    orderedQty: number
    orderQty: number
    unplannedOrdersQty: number
    qty: number
  }

  /**
   * com.tp.future.plan.model.ProduceSchedulingDtl
   *
   * ProduceSchedulingDtl
   */
  interface ProduceSchedulingDtl {
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 产品ID
     */
    itemId: string
    /**
     * 主表ID
     */
    masId: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 排单数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表Id
     */
    taskDtlId: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * ProdWeavingSchedulingParam
   */
  interface ProduceTaskForProduceScheduling {
    /**
     * 单据日期
     */
    beginDocDate?: string
    /**
     * 排单单号
     */
    billNo: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 下单组织
     */
    compId: string
    /**
     * 订单交货日期
     */
    deliveryDate?: string
    /**
     * 下单部门
     */
    deptId?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: number
    /**
     * 生产结束日期
     */
    endDate: string
    /**
     * 单据日期
     */
    endDocDate?: string
    /**
     * 提字色
     */
    fontId?: string
    id?: string
    /**
     * 产品ID
     */
    itemId: string
    /**
     * 主表ID
     */
    masId: string
    menuId?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 生产组织
     */
    prodCompId: string
    /**
     * 生产部门
     */
    prodDeptId: string
    /**
     * 生产类型
     */
    prodType?: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 生产开始日期
     */
    startDate: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * ProduceSupplementaryOrderAddForm
   */
  interface ProduceSupplementaryOrder {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    id: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 生产单号id
     */
    prodOrderId?: string
    prodSupplementaryOrderList?: ProduceSupplementaryOrderDtl[]
    /**
     * 任务单表Id
     */
    taskId: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type ProduceSupplementaryOrderRequestParams = PartialArrayFields<ProduceSupplementaryOrder>

  /**
   * com.tp.future.plan.model.ProduceSupplementaryOrderDtl
   *
   * ProduceSupplementaryOrderDtl
   */
  interface ProduceSupplementaryOrderDtl {
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 补数
     */
    complementaryNum?: number
    /**
     * 提字色
     */
    fontId?: string
    id?: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 计划数
     */
    planQty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表Id
     */
    taskDtlId?: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * ProdSupplementaryOrderParam
   */
  interface ProduceTaskForProduceSupplementaryOrder {
    /**
     * 单据日期
     */
    beginDocDate?: string
    /**
     * 颜色
     */
    colorId?: string
    docStatus?: number
    /**
     * 单据日期
     */
    endDocDate?: string
    /**
     * 提字色
     */
    fontId?: string
    id?: string
    /**
     * 产品ID
     */
    itemId?: string
    menuId?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 生产单号
     */
    prodOrderNo?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * PurchMaterialPlanAddForm
   */
  interface PurchaseMaterialPlan {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 配置项，--> 款号需验证 createBaseItem 0否，1是，默认1 ，默认0 若=0时则在款号信息录入时需要添加生产货号及货品名称，=1时则调用货品信息
     */
    createBaseItem?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 数量明细 -->删除
     */
    delIds?: string[]
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 客户交期
     */
    custDeliveryDate?: string
    /**
     * 审批状态
     */
    docStatus: string
    /**
     * 数量明细 -->竖排
     */
    dtlList?: PurchaseMaterialPlanDtl[]
    /**
     * 尺码横排 --> 数据
     */
    dtlSizeCrossDatas?: PurchaseMaterialPlanDtl[]
    /**
     * 尺码横排 --> 尺码
     */
    dtlSizeCrossMap?: MaterialSizeCrossMap
    /**
     * 主键ID
     */
    id: string
    /**
     * 产品类型
     */
    itemTypeId: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 采购员
     */
    purchasingId?: string
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag?: string
    /**
     * 申购类型 1->订单需求 2->补料需求 3->样板需求
     */
    subscribeType?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type PurchaseMaterialPlanRequestParams = Partial<PartialArrayFields<PurchaseMaterialPlan>>

  /**
   * com.tp.future.mrp.addForm.PurchMaterialPlanDtlAddForm
   *
   * PurchMaterialPlanDtlAddForm
   */
  interface PurchaseMaterialPlanDtl {
    /**
     * 批号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键ID
     */
    id?: string
    /**
     * 产品
     */
    itemId?: string
    /**
     * 损耗数量
     */
    lossesQty?: number
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 颜色
     */
    materialColorId?: string
    /**
     * 物料
     */
    materialItemId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 计划需求数量
     */
    planQty?: number
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 损耗%
     */
    rate?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 库存数
     */
    stocksQty?: number
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 基本单位
     */
    unitId?: string
    [property: string]: any
  }

  type PurchaseMaterialPlanDtlRequestParams = Partial<PurchaseMaterialPlanDtl> & {
    seqCrossNumber: number
  }

  /**
   * PurchMaterialOrderAddForm
   */
  interface PurchaseMaterialOrder {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId: string
    /**
     * 配置项，--> 款号需验证 createBaseItem 0否，1是，默认1 ，默认0 若=0时则在款号信息录入时需要添加生产货号及货品名称，=1时则调用货品信息
     */
    createBaseItem?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 数量明细 -->删除
     */
    delIds?: string[]
    /**
     * 申购部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    /**
     * 数量明细 -->竖排
     */
    dtlList?: PurchaseMaterialOrderDtl[]
    /**
     * 尺码横排 --> 数据
     */
    dtlSizeCrossDatas?: PurchaseMaterialOrderDtl[]
    /**
     * 尺码横排 --> 尺码
     */
    dtlSizeCrossMap?: MaterialSizeCrossMap
    /**
     * 主键id
     */
    id: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 菜单Id
     */
    menuId: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 采购员
     */
    purchasingId?: string
    /**
     * 采购计划单Id
     */
    purrchPlanBillId?: string
    /**
     * 采购计划单号
     */
    purrchPlanBillNo: string
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag?: string
    /**
     * 申购类型 1->订单需求 2->补料需求 3->样板需求
     */
    subscribeType: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type PurchaseMaterialOrderRequestParams = Partial<PartialArrayFields<PurchaseMaterialOrder>>

  /**
   * com.tp.future.mrp.addForm.PurchMaterialOrderDtl
   *
   * PurchMaterialOrderDtl
   */
  interface PurchaseMaterialOrderDtl {
    /**
     * 批号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键ID
     */
    id?: string
    /**
     * 产品
     */
    itemId?: string
    /**
     * 损耗数量
     */
    lossesQty?: number
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 颜色
     */
    materialColorId?: string
    /**
     * 物料
     */
    materialItemId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 计划需求数量
     */
    planQty?: number
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 损耗%
     */
    rate?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 库存数
     */
    stocksQty?: number
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 基本单位
     */
    unitId?: string
    [property: string]: any
  }

  type PurchaseMaterialOrderDtlRequestParams = Partial<PurchaseMaterialOrderDtl> & {
    seqCrossNumber: number
  }

  interface PurchaseMaterialPlanDtlForOrder extends PurchaseMaterialPlanDtl {
    notPurchasedQty: number
    qty: number
    planQty: number
    purchasedQty: number
  }

  /**
   * StorePurchInvReportParam
   */
  interface PurchaseInBoundVerify {
    batchId?: string
    /**
     * 单据日期
     */
    beginDocDate?: string
    /**
     * 采购订单号
     */
    billNo?: string
    colorId?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus?: number
    /**
     * 单据日期
     */
    endDocDate?: string
    id?: string
    /**
     * 产品/物料名称
     */
    itemId?: string
    materialSupplierId?: string
    /**
     * 菜单ID
     */
    menuId?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 生产单号
     */
    prodOrderId?: string
    twistId?: string
    [property: string]: any
  }

  /**
   * ProdTaskParam
   */
  interface ProduceOrderForPurchasePlan {
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 条码
     */
    barcode?: string
    /**
     * 单据日期
     */
    beginDocDate?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 客户
     */
    custId?: string
    /**
     * 交货日期
     */
    deliveryDate?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 审批状态
     */
    docStatus?: string
    /**
     * 染厂
     */
    dyeingSupplierId?: string
    /**
     * 业务员
     */
    empId?: string
    endDocDate?: string
    /**
     * 完工标志 0未完工 1已完工
     */
    finished?: string
    /**
     * 主键ID
     */
    id?: string
    /**
     * 模糊搜索key
     */
    keyword?: string
    orderNo?: string
    poNo?: string
    prodOrderId: string
    /**
     * 生产单号
     */
    prodOrderNo: string
    /**
     * 生产单类型 1->大货订单 2->加工单 3->样板单
     */
    prodType?: number
    /**
     * 生产接单公司
     */
    rcvCompId?: string
    /**
     * 来源单据Id 打样申请单/销售单
     */
    sourceBillId?: string
    sourceBillNo?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 上游单号 打样申请单/销售单(订单号)
     */
    upstreamOrderNo?: string
    /**
     * 织造类型 0->按白坯 1->按颜色
     */
    weavingType?: string
    /**
     * 工段 1->织造 2->染色 3->缝制 4->包装 5->色检 6->其它
     */
    workSection?: number
    [property: string]: any
  }

  interface ProduceOrder {
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 产品分类
     */
    categoryId?: string
    categoryName?: string
    /**
     * 币种
     */
    ccyId?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId: string
    /**
     * 尺寸表
     */
    cptSizeCrossDatas?: MapString[]
    /**
     * 配置项，--> 款号需验证 createBaseItem 0否，1是，默认1 ，若=0时则在款号信息录入时需要添加生产货号及货品名称，=1时则调用货品信息
     */
    createBaseItem: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 客户交期
     */
    custDeliveryDate?: string
    /**
     * 客款号
     */
    custExceptionNumber: string
    /**
     * 客户
     */
    custId: string
    /**
     * 数量明细 -->删除
     */
    delIds?: string[]
    /**
     * 制单部门
     */
    deptId: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate: string
    /**
     * 审批状态
     */
    docStatus?: string
    /**
     * 数量明细 -->竖排
     */
    dtlList?: ProdOrderDtlAddForm[]
    /**
     * 尺码横排 --> 数据
     */
    dtlSizeCrossDatas?: MapString[]
    /**
     * 尺码横排 --> 尺码
     */
    dtlSizeCrossMap?: MapString
    /**
     * 染厂
     */
    dyeingSupplierId: string
    /**
     * 业务员
     */
    empId: string
    /**
     * 是否印花
     */
    fisPrinting: string
    /**
     * 前道打样师傅
     */
    frontChefId?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 产品编码
     */
    itemCode: string
    /**
     * 产品
     */
    itemId?: string
    /**
     * 产品名称
     */
    itemName: string
    /**
     * 菜单Id
     */
    menuId: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 订单类型
     */
    orderTypeId: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * 付款方式
     */
    payMethodId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 订单号
     */
    prodOrderNo: string
    /**
     * 打样单Id
     */
    proofingBillId?: string
    /**
     * 打样单号
     */
    proofingBillNo?: string
    /**
     * 接单公司
     */
    rcvCompId?: string
    /**
     * 销售订单Id
     */
    saleOrderId?: string
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag: string
    /**
     * 销售单位
     */
    unitId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * ProdProcessTableSub
   */
  interface ProduceProcessFlowSub {
    id: string
    /**
     * 机形
     */
    mcTypeId?: string
    /**
     * 单价
     */
    price?: number | null
    /**
     * 生产工序
     */
    procedureId?: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 标准SAN/s
     */
    standardSam?: number
    /**
     * 标准工时
     */
    standardWorkingHours?: number | null
    /**
     * 技术等级
     */
    technicalLevelId?: string
    /**
     * 技术等级基数
     */
    technicalLevelRate?: number
    /**
     * 工序描述
     */
    workDesc?: string
    [property: string]: any
  }

  /**
   * ProdDyePlanAddForm
   */
  interface ProduceScheduleDye {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 计划组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    delIds?: string[]
    /**
     * 计划部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus?: string
    dtlList?: ProduceScheduleDyeDtl[]
    /**
     * 染厂
     */
    dyeingSupplierId?: string
    id: string
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    masId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 尺码横排*数据
     */
    sizeCrossData?: ProduceScheduleDyeDtl[]
    /**
     * 尺码横排标志 0:竖排 1：横排
     */
    sizeCrossFlag: string
    /**
     * 尺码横排*尺码
     */
    sizeCrossMap?: MaterialSizeCrossMap
    /**
     * 业务类型
     */
    sizeCrossType?: number
    /**
     * 来源单据id
     */
    sourceBillId?: string
    /**
     * 来源单据号
     */
    sourceBillNo?: string
    /**
     * 来源单据类型
     */
    sourceBillType?: number
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 更新时间
     */
    updateTime?: string
    [property: string]: any
  }

  type ProduceScheduleDyeRequestParams = Partial<PartialArrayFields<ProduceScheduleDye>>

  /**
   * com.tp.future.plan.model.ProduceScheduleDyeDtl
   *
   * ProduceScheduleDyeDtl
   */
  interface ProduceScheduleDyeDtl {
    /**
     * 批次
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    id?: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 税额
     */
    taxAmount?: number
    /**
     * 含税金额
     */
    taxFamt?: number
    /**
     * 含税单价
     */
    taxPrice?: number
    /**
     * 税率
     */
    taxRate?: number
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * ProdPickupPlanAddForm
   */
  interface ScheduleReceiveMaterial {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 发料组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    delDtlIds?: string[]
    delSubIds?: string[]
    /**
     * 发料部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    dtlList?: ScheduleReceiveMaterialDtl[]
    id: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifytime?: string
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 来源单据id
     */
    sourceBillId?: string
    /**
     * 来源单据号
     */
    sourceBillNo?: string
    /**
     * 来源单据类型 1.整单 2.前道排单 3.机台计划单 4.补料单
     */
    sourceBillType?: string
    subList?: ScheduleReceiveMaterialDtlSub[]
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type ScheduleReceiveMaterialRequestParams = Partial<PartialArrayFields<ScheduleReceiveMaterial>>

  /**
   * com.tp.future.plan.model.ProdPickupPlanDtl
   *
   * ProdPickupPlanDtl
   */
  interface ScheduleReceiveMaterialDtl {
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    id?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 物料颜色
     */
    materialColorId?: string
    /**
     * 物料ID
     */
    materialItemId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 税额
     */
    taxAmount?: number
    /**
     * 含税金额
     */
    taxFamt?: number
    /**
     * 含税单价
     */
    taxPrice?: number
    /**
     * 税率
     */
    taxRate?: number
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * com.tp.future.plan.model.ScheduleReceiveMaterialDtlSub
   *
   * ScheduleReceiveMaterialDtlSub
   */
  interface ScheduleReceiveMaterialDtlSub {
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 从表id
     */
    dtlId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    id?: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 机台
     */
    mcId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 来源单据id
     */
    sourceBillId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 税额
     */
    taxAmount?: number
    /**
     * 含税金额
     */
    taxFamt?: number
    /**
     * 含税单价
     */
    taxPrice?: number
    /**
     * 税率
     */
    taxRate?: number
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  type OutsourceOrderDtlForOutsourceOutbound = OutsourceOrderDtl & {
    taskDtlId: string
  }

  /**
   * java.lang.Object
   *
   * Object
   */
  interface ProduceWeavingDelivery {
    batchNumberId?: string
    batchNumberName?: string
    /**
     * 坯布系数
     */
    fabricFactor?: number
    id: string
    docStatus: string
    masId?: string
    mateItemCode?: string
    mateItemName?: string
    materialColorId?: string
    materialColorName?: string
    materialItemId?: string
    materialSupplierId?: string
    materialSupplierName?: string
    /**
     * 产品系数
     */
    productFactor?: number
    qty?: number | null
    /**
     * 交货数
     */
    conesNum?: number | null
    twistId?: string
    twistName?: string
    unitId?: string
    unitName?: string
    weavingRatioId?: string
    weavingRatioName?: string
    [property: string]: any
  }

  interface ProduceWhiteBilletInspection {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 机台计划条码
     */
    barcode?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 班次
     */
    clsId: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司
     */
    compId: string
    /**
     * 创建人
     */
    createBy: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 次品
     */
    defectiveQty?: number | null
    /**
     * 所属部门
     */
    deptId: string
    /**
     * 产量日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 打印染色备注
     */
    dyeMemo?: string
    /**
     * 员工
     */
    empId: string
    /**
     * 误差
     */
    errorQty?: number
    /**
     * 程序号ID
     */
    fdProgramId?: string
    /**
     * 提字色
     */
    fontId?: string
    id: string
    /**
     * 产品ID
     */
    itemId: string
    /**
     * 下机长度
     */
    logoutHeight?: string
    /**
     * 下机时间/s
     */
    logoutTime?: number
    /**
     * 克重/g
     */
    logoutWeight?: number
    /**
     * 下机腰宽
     */
    logoutWidth?: string
    /**
     * 机台
     */
    mcId: string
    /**
     * 机台计划从表Id
     */
    mcPlanDtlId?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * 工序
     */
    procedureId?: string
    /**
     * 生产单号id
     */
    prodOrderId: string
    /**
     * 数量
     */
    qty: number | null
    // qualityyieldList?: Qualityyield[]
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表Id
     */
    taskDtlId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 织造条码
     */
    weavingBarcode: string
    /**
     * 扎号
     */
    weavingMark?: string
    /**
     * 报工数量
     */
    weavingQty?: number
    /**
     * 织造配比Id
     */
    weavingRatioId?: string
    /**
     * 织造报工产量Id
     */
    weavingYieldId?: string
    [property: string]: any
  }

  /**
   * DyeingProcess
   */
  interface ProduceTechDyeing {
    /**
     * 助记码
     */
    code?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    id: string
    /**
     * 菜单ID
     */
    menuId?: string
    /**
     * 名称
     */
    name?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 备注
     */
    remark?: string
    /**
     * 启用状态：0->禁用；1->启用
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }
  /**
   * TurnSheetAddForm
   */
  interface ProduceHandover {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 制单组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 需要删除的子表id
     */
    delIds?: string[]
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 子表数据
     */
    dtlList?: ProduceHandoverDtl[]
    id: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 出库类型
     */
    outinTypeId?: string
    /**
     * 签收人
     */
    signBy?: string
    /**
     * 签收备注
     */
    signMemo?: string
    /**
     * 签收状态 0->未签收 1->已签收
     */
    signStatus: string
    /**
     * 签收时间
     */
    signTime?: string
    /**
     * 来源单据号
     */
    sourceBillNo?: string
    /**
     * 来源标识
     */
    sourceFlag?: number
    /**
     * 来源id
     */
    sourceId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    /**
     * 发出仓库
     */
    whId?: string
    [property: string]: any
  }

  type ProduceHandoverRequestParams = Partial<PartialArrayFields<ProduceHandover>>

  /**
   * com.tp.future.plan.model.ProduceHandoverDtl
   *
   * ProduceHandoverDtl
   */
  interface ProduceHandoverDtl {
    /**
     * 条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 提字色
     */
    fontId?: string
    id?: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 退库数量
     */
    qty?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber?: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 来源从表id
     */
    sourceDtlId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 织造条码
     */
    weavingBarcode?: string
    /**
     * 库位
     */
    whLcId?: string
    [property: string]: any
  }
  /**
   * ProofPatternMaker
   */
  interface ProofingMaster {
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 主键id
     */
    id: string
    proofType?: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 打样师傅用户ID
     */
    userId?: string

    [property: string]: any
  }

  /**
   * ClothingPartParam
   */
  interface ProofingClothingPart {
    /**
     * 助记码
     */
    code?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string

    type: string
    /**
     * 主键id
     */
    id: string
    /**
     * 模糊搜索key
     */
    keyword?: string
    /**
     * 名称
     */
    name: string
    remark?: string
    /**
     * 启用状态：0->禁用；1->启用
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * ProdWhiteBlank
   */
  interface ProduceWhiteBlank {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 机台计划条码
     */
    barcode?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 班次
     */
    clsId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司
     */
    compId: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId: string
    /**
     * 产量日期
     */
    docDate: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 打印染色备注
     */
    dyeMemo?: string
    /**
     * 员工
     */
    empId: string
    /**
     * 金额
     */
    famt?: number
    /**
     * 程序号ID
     */
    fdProgramId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 产品Id
     */
    itemId: string
    /**
     * 下机长度
     */
    logoutHeight?: string
    /**
     * 下机时间/s
     */
    logoutTime?: number
    /**
     * 克重/g
     */
    logoutWeight?: number
    /**
     * 下机腰宽
     */
    logoutWidth?: string
    /**
     * 机台
     */
    mcId?: string
    /**
     * 机台计划从表Id
     */
    mcPlanDtlId?: string
    /**
     * 部件
     */
    partsId: string
    /**
     * 单价
     */
    price?: number
    /**
     * 工序
     */
    procedureId: string
    /**
     * 生产单Id
     */
    prodOrderId: string
    /**
     * 产量
     */
    qty?: number | null
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表Id
     */
    taskDtlId?: string
    /**
     * 小组
     */
    teamId?: string
    /**
     * 基本单位
     */
    unitId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 织造条码
     */
    weavingBarcode: string
    /**
     * 扎号
     */
    weavingMark: string
    /**
     * 织造配比Id
     */
    weavingRatioId?: string
    /**
     * 白坯质检Id
     */
    whiteInspectionIds: string
    [property: string]: any
  }

  /**
   * HandoverOrder
   */
  interface ProduceTurnover {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 条码
     */
    barcode?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 制单组织
     */
    compId: string
    /**
     * 创建人
     */
    createBy: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 单据日期
     */
    docDate: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 提字色
     */
    fontId?: string
    id: string
    /**
     * 产品ID
     */
    itemId: string
    /**
     * 产品类型
     */
    itemTypeId: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 出库类型
     */
    outinTypeId: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 数量
     */
    qty?: number | null
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 签收人
     */
    signBy?: string
    /**
     * 签收备注
     */
    signMemo?: string
    /**
     * 签收状态 0->未签收 1->已签收
     */
    signStatus?: string
    /**
     * 签收时间
     */
    signTime?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 来源单据号
     */
    sourceBillNo?: string
    /**
     * 来源标识
     */
    sourceFlag?: boolean
    /**
     * 来源id
     */
    sourceId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    /**
     * 发出仓库
     */
    whId: string
    /**
     * 库位
     */
    whLcId?: string
    [property: string]: any
  }

  /**
   * ProdSewingSchedulingAddForm
   */
  interface ProduceSewingScheduling {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 排单单号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 排单组织
     */
    compId: string
    /**
     * 创建人
     */
    createBy: string
    /**
     * 创建时间
     */
    createTime: string
    /**
     * 需要删除的子表数据
     */
    delIds?: string[]
    /**
     * 排单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    dtlList?: ProduceSewingSchedulingDtl[]
    /**
     * 主键id
     */
    id: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type ProduceSewingSchedulingRequestParams = Partial<PartialArrayFields<ProduceSewingScheduling>>

  /**
   * ProduceSewingSchedulingDtl对象
   *
   * ProduceSewingSchedulingDtl
   */
  interface ProduceSewingSchedulingDtl {
    /**
     * 条码
     */
    barcode: string
    /**
     * 筐号
     */
    basketNum?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 产品ID
     */
    itemId: string
    /**
     * 下机时间/s
     */
    logoutTime?: number
    /**
     * 克重/g
     */
    logoutWeight?: number
    /**
     * 主表ID
     */
    masId: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 缸号
     */
    ourCylinderNum?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * 生产单Id
     */
    prodOrderId: string
    /**
     * 数量
     */
    qty: number
    /**
     * 横排序号
     */
    seqCrossNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 染厂缸号
     */
    stainCylinderNum?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * ProdSewingIssueCardAddForm
   */
  interface ProduceSewingIssuing {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 排单单号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId: string
    /**
     * 创建人
     */
    createBy: string
    /**
     * 创建时间
     */
    createTime?: string
    delIds?: string[]
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    dtlList?: ProduceSewingIssuingDtl[]
    /**
     * 主键id
     */
    id: string
    /**
     * 产品ID
     */
    itemId: string
    /**
     * 生产单Id
     */
    prodOrderId: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type ProduceSewingIssuingRequestParams = Partial<PartialArrayFields<ProduceSewingIssuing>>

  /**
   * ProdSewingIssueCardDtl对象
   *
   * ProdSewingIssueCardDtl
   */
  interface ProduceSewingIssuingDtl {
    /**
     * 条码
     */
    barcode: string
    /**
     * 筐号
     */
    basketNum?: string
    /**
     * 颜色
     */
    colorId: string
    /**
     * 是否销卡 0->正常 1->销卡
     */
    fisCancelCard?: string
    /**
     * 是否作废 0->正常 1->作废
     */
    fisVoid?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 产品ID
     */
    itemId: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * 生产单Id
     */
    prodOrderId: string
    /**
     * 数量
     */
    qty: number
    /**
     * rfid卡号
     */
    rfidId?: string
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 尺码
     */
    sizeId: string
    /**
     * 染色缸号
     */
    stainCylinderNum?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表id
     */
    taskDtlId?: string
    /**
     * 单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * ProcedureRfidCard
   */
  interface ProduceProcedureRfidCard {
    /**
     * 制单组织
     */
    compId: string
    /**
     * 创建人
     */
    createBy: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 制单部门
     */
    deptId?: string
    id: string
    /**
     * 绑定工序
     */
    procedureId: string
    /**
     * 说明
     */
    remark?: string
    /**
     * RFID卡号
     */
    rfidId: string
    /**
     * 状态
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 发货仓
     */
    whCodeId?: string
    /**
     * 本位仓
     */
    whId?: string
    [property: string]: any
  }

  /**
   * OutsourceCheckSheetAddForm
   */
  interface OutsourceCheckSheet {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 收货码
     */
    barcode?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 制单组织
     */
    compId?: string
    /**
     * 分检验收单尺寸表id
     */
    componentsIds?: string[]
    /**
     * 分检验收单尺寸表
     */
    componentsList?: OutsourceCheckSheetComponents[]
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 缸号
     */
    cylinderNum?: string
    /**
     * 分检验收单疵点表id
     */
    defectiveIds: OutsourceCheckSheetDefective[]
    /**
     * 分检验收单疵点表
     */
    defectiveList: OutsourceCheckSheetDefective[]
    /**
     * 次品
     */
    defectiveQty?: number
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 质检员
     */
    empId?: string
    /**
     * 误差数
     */
    errorQty?: number
    /**
     * 提字色
     */
    fontId?: string
    id: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 克重
     */
    logoutWeight?: number
    /**
     * 加工类型
     */
    osTypeId?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 工序
     */
    procedureId?: string
    /**
     * 生产单号
     */
    prodOrderId?: string
    /**
     * 数量
     */
    qty?: number | null
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 染色缸号
     */
    stainCylinderNum?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 加工商/染厂
     */
    supplierId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 织造配比
     */
    weavingRatioId?: string
    /**
     * 重量
     */
    weight?: number | null
    [property: string]: any
  }

  type OutsourceCheckSheetRequestParams = Partial<PartialArrayFields<OutsourceCheckSheet>>

  /**
   * 分检验收单尺寸表
   *
   * OutsourceCheckSheetComponents
   */
  interface OutsourceCheckSheetComponents {
    /**
     * 部位
     */
    cptsId?: string
    /**
     * 度法
     */
    degreeMethod?: string
    id?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 运行公差
     */
    sizeValue?: string
    /**
     * 订单尺寸表id
     */
    sourceStdId?: string
    /**
     * 公差+
     */
    toleranceAdd?: string
    /**
     * 公差-
     */
    toleranceSub?: string
    [property: string]: any
  }

  /**
   * 分检验收单疵点表
   *
   * OutsourceCheckSheetDefective
   */
  interface OutsourceCheckSheetDefective {
    /**
     * 判定 1-不良品 2-次品 3-染色返工 4-织造返工
     */
    decideType?: string
    /**
     * 次品数量
     */
    defectiveQty?: number
    id?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 疵点类型
     */
    qltItemId?: string
    /**
     * 序号
     */
    seqNumber: number
    [property: string]: any
  }

  /**
   * SewingRework
   */
  interface ProduceSewingRework {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 收货码
     */
    barcode?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 制单组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 缸号
     */
    cylinderNum?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    /**
     * 返修员
     */
    empId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 检验员
     */
    inspectorEmpId?: string
    /**
     * 检验工序
     */
    inspectorProcedureId?: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 克重
     */
    logoutWeight?: number
    /**
     * 部件
     */
    partsId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 生产单号
     */
    prodOrderId?: string
    /**
     * 疵点类型
     */
    qltItemId?: string
    /**
     * 数量
     */
    qty?: number | null
    /**
     * 返修工序
     */
    reProcedureId?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 染色缸号
     */
    stainCylinderNum?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 织造配比
     */
    weavingRatioId?: string
    /**
     * 重量
     */
    weight?: number | null
    [property: string]: any
  }

  /**
   * ProdYield
   */
  interface ProduceYield {
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 条码
     */
    barcode?: string
    /**
     * 筐号
     */
    basketNum?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 班次
     */
    clsId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 次品
     */
    defectiveQty?: number
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态
     */
    docStatus: string
    /**
     * 业务员
     */
    empId?: string
    /**
     * 误差
     */
    errorQty?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 发卡单号
     */
    issuingDtlBillNo?: string
    /**
     * 发卡从表Id
     */
    issuingDtlId?: string
    itemId?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * 工序
     */
    procedureId?: string
    /**
     * 生产单号 打样申请单单据号/销售单(订单号)
     */
    prodOrderId?: string
    prodOrderNo?: string
    /**
     * 生产单类型 1->大货订单 2->加工单 3->样板单
     */
    prodType?: number
    /**
     * 数量
     */
    qty?: number | null
    /**
     * rfid卡号
     */
    rfidId?: string
    saleOrderId?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 来源单据Id 打样申请单/销售单
     */
    sourceBillId?: string
    /**
     * 染色缸号
     */
    stainCylinderNum?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表Id
     */
    taskDtlId?: string
    /**
     * 小组
     */
    teamId?: string
    /**
     * 基本单位
     */
    unitId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 织造报工条码
     */
    weavingBarcode?: string
    /**
     * 织造报工扎号
     */
    weavingMark?: string
    /**
     * 工段 1->织造 2->染色 3->缝制 4->包装 5->色检 6->其它
     */
    workSection?: number
    [property: string]: any
  }

  /**
   * CheckRework
   */
  interface OutsourceCheckRework {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 收货码
     */
    barcode?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 制单组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 缸号
     */
    cylinderNum?: string
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    /**
     * 返修员
     */
    empId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 检验员
     */
    inspectorEmpId?: string
    /**
     * 检验工序
     */
    inspectorProcedureId?: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 克重
     */
    logoutWeight?: number
    /**
     * 部件
     */
    partsId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 生产单号
     */
    prodOrderId?: string
    /**
     * 疵点类型
     */
    qltItemId?: string
    /**
     * 数量
     */
    qty?: number | null
    /**
     * 返修工序
     */
    reProcedureId?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 染色缸号
     */
    stainCylinderNum?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 织造配比
     */
    weavingRatioId?: string
    /**
     * 重量
     */
    weight?: number | null
    [property: string]: any
  }

  /**
   * SewingSheetAddForm
   */
  interface ProduceSewingSheet {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 条码
     */
    barcode?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 制单组织
     */
    compId?: string
    /**
     * 质检单尺寸表删除
     */
    componentsIdList?: string[]
    /**
     * 质检单尺寸表
     */
    componentsList?: ProduceSewingSheetComponents[]
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 缸号
     */
    cylinderNum?: string
    /**
     * 质检单疵点表删除
     */
    defectiveIdList?: string[]
    /**
     * 质检单疵点表
     */
    defectiveList?: ProduceSewingSheetDefective[]
    /**
     * 次品
     */
    defectiveQty?: number | null
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 单据日期
     */
    docDate: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    /**
     * 检验员
     */
    empId?: string
    /**
     * 误差数
     */
    errorQty?: number | null
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 克重
     */
    logoutWeight?: number
    /**
     * 部件
     */
    partsId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 检验工序
     */
    procedureId?: string
    /**
     * 生产单号
     */
    prodOrderId?: string
    /**
     * 正品数量
     */
    qty?: number | null
    /**
     * 卡号
     */
    rfidId?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 染色缸号
     */
    stainCylinderNum?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 织造配比
     */
    weavingRatioId?: string
    /**
     * 重量
     */
    weight?: number | null
    [property: string]: any
  }

  type ProduceSewingSheetRequestParams = Partial<PartialArrayFields<ProduceSewingSheet>>

  /**
   * ProduceSewingSheetComponents对象
   *
   * ProduceSewingSheetComponents
   */
  interface ProduceSewingSheetComponents {
    /**
     * 部位
     */
    cptsId?: string
    /**
     * 度法
     */
    degreeMethod?: string
    /**
     * 主键id
     */
    id?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber?: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 运行公差
     */
    sizeValue?: string
    /**
     * 订单尺寸表id
     */
    sourceStdId?: string
    /**
     * 公差+
     */
    toleranceAdd?: string
    /**
     * 公差-
     */
    toleranceSub?: string
    [property: string]: any
  }

  /**
   * ProduceSewingSheetDefective对象
   *
   * ProduceSewingSheetDefective
   */
  interface ProduceSewingSheetDefective {
    /**
     * 判定 1不良品 2次品
     */
    decideType?: string
    /**
     * 次品数量
     */
    defectiveQty?: number
    /**
     * 主键id
     */
    id?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 疵点类型
     */
    qltItemId?: string
    /**
     * 序号
     */
    seqNumber: number
    [property: string]: any
  }

  /**
   * ProdWeavingClassAddForm
   */
  interface ProduceWeavingClass {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 排单单号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 班次
     */
    clsId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 需要删除的从表id
     */
    delIds?: string[]
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    /**
     * 织造机台排班从表
     */
    dtlList?: ProduceWeavingClassDtl[]
    /**
     * 结束时间
     */
    endTime?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 开始时间
     */
    startTime?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 员工用户
     */
    userId?: string
    [property: string]: any
  }

  type ProduceWeavingClassRequestParams = Partial<PartialArrayFields<ProduceWeavingClassDtl>>

  /**
   * ProdWeavingClassDtl对象
   *
   * ProdWeavingClassDtl
   */
  interface ProduceWeavingClassDtl {
    /**
     * 主键id
     */
    id?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 机台
     */
    mcId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber?: number
    [property: string]: any
  }

  /**
   * ProdTaskParam
   */
  interface ProduceTaskPrimaryFields {
    /**
     * 主键ID
     */
    id: string
    /**
     * 菜单ID
     */
    menuId?: string
    /**
     * os类型
     */
    osTypeId?: string
    /**
     * 生产接单公司
     */
    rcvCompId: string
    /**
     * 加工商
     */
    supplierId?: string
    /**
     * 类型属性
     */
    typeAttribute?: number
    /**
     * 工段 1->织造 2->染色 3->缝制 4->包装 5->色检 6->其它
     */
    workSection?: string
    [property: string]: any
  }

  /**
   * WeavingProcessPriceAddForm
   */
  interface ProduceWeavingProcessPrice {
    approvalChkMode?: string
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 通用审批
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 需要删除的子表数据
     */
    delIds?: string[]
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 子表数据
     */
    dtlList?: ProduceWeavingProcessPriceDtl[]
    id: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type ProduceWeavingProcessPriceRequestParams = Partial<
    PartialArrayFields<ProduceWeavingProcessPrice>
  >

  /**
   * 织造工序单价从表实体
   *
   * WeavingProcessPriceDtl
   */
  interface ProduceWeavingProcessPriceDtl {
    /**
     * 次品率%
     */
    defectiveRate?: number
    /**
     * 废品率%
     */
    errorRate?: number
    id?: string
    /**
     * 产品Id
     */
    itemId?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 配件
     */
    partsId?: string
    /**
     * 工序
     */
    procedureId?: string
    /**
     * 工价
     */
    processPrice?: number
    /**
     * 生产订单id
     */
    prodOrderId?: string
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 针耗%
     */
    stitchRate?: number
    taskDtlIds?: string
    [property: string]: any
  }

  /**
   * OrderThrowing
   */
  interface SystemOrderThrowing {
    /**
     * 所属组织
     */
    compId?: string
    compName?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 下限
     */
    downQty?: number
    /**
     * 是否按百分比
     */
    fisDirect?: '0' | '1'
    /**
     * 主键id
     */
    id: string
    rate?: number
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 上限
     */
    upQty?: number
    [property: string]: any
  }

  type SystemSupplementaryThrowing = SystemOrderThrowing

  interface OutsourceDyeProgress {
    prodOrderId?: string
    prodOrderNo?: string
    poNo?: string
    itemId?: string
    itemCode?: string
    itemName?: string
    colorName?: string
    colorId?: string
    sizeName?: string
    styleName?: string
    spefName?: string
    fontName?: string
    batchName?: string
    unitName?: string
    sizeId?: string
    styleId?: string
    spefId?: string
    fontId?: string
    batchId?: string
    unitId?: string
    orderQty?: number
    planQty?: number
    qty?: number
    otyQty?: number
    conesNum?: number
    checkSheetQty?: number
    defectiveQty?: number
    errorQty?: number
    id: string
  }

  /**
   * MachineRegion
   */
  interface MachineRegion {
    /**
     * 助记码
     */
    code?: string
    /**
     * 创建人
     */
    createBy?: string
    createByName?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 菜单id
     */
    menuId?: string
    /**
     * 名称
     */
    name?: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 启用状态：0->禁用；1->启用
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    updateByName?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * AssignedCenter
   */
  interface AssignedCenter {
    /**
     * 助记码
     */
    code?: string
    /**
     * 创建人
     */
    createBy?: string
    createByName?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 菜单id
     */
    menuId?: string
    /**
     * 名称
     */
    name?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 备注
     */
    remark?: string
    /**
     * 启用状态：0->禁用；1->启用
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    updateByName?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * ProdMachineRepair
   */
  interface ProduceMachineRepair {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 排单单号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 班次
     */
    clsId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 需要删除的子表数据
     */
    delIds?: string[]
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    /**
     * 子表数据
     */
    dtlList?: ProduceMachineRepairDtl[]
    /**
     * 结束时间
     */
    endTime?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 开始时间
     */
    startTime?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 员工用户
     */
    userId?: string
    [property: string]: any
  }

  type ProduceMachineRepairRequestParams = Partial<PartialArrayFields<ProduceMachineRepair>>

  /**
   * com.tp.future.plan.model.ProdMachineRepairDtl
   *
   * ProdMachineRepairDtl
   */
  interface ProduceMachineRepairDtl {
    /**
     * 巡检员
     */
    equpEmpId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 机修员
     */
    mcEmpId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 台检员
     */
    qltEmpId?: string
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    [property: string]: any
  }

  /**
   * ComponentsSetting
   */
  export interface ComponentsSetting {
    /**
     * 尺寸类型
     */
    cptTypes?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 单据类型 1分检 2尾检
     */
    qltType?: number | string
    /**
     * 说明
     */
    remark?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }
  interface WarehouseInBoundComprehensiveSummary {
    countId?: string
    current?: number
    maxLimit?: number
    optimizeCountSql?: boolean
    optimizeJoinOfCountSql?: boolean
    orders?: OrderItem[]
    pages?: number
    records?: WarehouseInboundComprehensiveSummaryDtl[]
    searchCount?: boolean
    size?: number
    total?: number
    [property: string]: any
  }

  interface WarehouseInboundComprehensiveSummaryDtl {
    barcode?: string
    batchId?: string
    batchName?: string
    billNo?: string
    bomBatchId?: string
    bomSupplierId?: string
    colorId?: string
    colorName?: string
    compId?: string
    compName?: string
    deptId?: string
    deptName?: string
    docDate?: string
    docStatus?: string
    famt?: number
    fontId?: string
    fontName?: string
    id?: string
    inTypeId?: string
    inTypeName?: string
    itemId?: string
    itemName?: string
    itemTypeId?: string
    itemTypeName?: string
    masId?: string
    mateDosageIds?: string
    materialSupplierId?: string
    materialSupplierName?: string
    memo?: string
    otherQty?: number
    poNo?: string
    price?: number
    prodOrderId?: string
    prodOrderNo?: string
    purchOrderDtlId?: string
    qty?: number
    seqCrossNumber?: number
    seqNumber?: number
    sizeId?: string
    sizeName?: string
    sourceBillNo?: string
    spefId?: string
    spefName?: string
    styleId?: string
    styleName?: string
    taxAmount?: number
    taxFamt?: number
    taxPrice?: number
    taxRate?: number
    twistId?: string
    twistName?: string
    unitId?: string
    unitName?: string
    whCodeId?: string
    whCodeName?: string
    whLcId?: string
    whLcName?: string
    [property: string]: any
  }

  interface WarehouseOutBoundComprehensiveSummary {
    countId?: string
    current?: number
    maxLimit?: number
    optimizeCountSql?: boolean
    optimizeJoinOfCountSql?: boolean
    orders?: OrderItem[]
    pages?: number
    records?: WarehouseOutBoundComprehensiveSummaryDtl[]
    searchCount?: boolean
    size?: number
    total?: number
    [property: string]: any
  }

  interface WarehouseOutBoundComprehensiveSummaryDtl {
    barcode?: string
    batchId?: string
    batchName?: string
    billNo?: string
    bomBatchId?: string
    bomSupplierId?: string
    colorId?: string
    colorName?: string
    compId?: string
    compName?: string
    deptId?: string
    deptName?: string
    docDate?: string
    docStatus?: string
    famt?: number
    fontId?: string
    fontName?: string
    id?: string
    inTypeId?: string
    inTypeName?: string
    itemId?: string
    itemName?: string
    itemTypeId?: string
    itemTypeName?: string
    masId?: string
    mateDosageIds?: string
    materialSupplierId?: string
    materialSupplierName?: string
    memo?: string
    otherQty?: number
    poNo?: string
    price?: number
    prodOrderId?: string
    prodOrderNo?: string
    purchOrderDtlId?: string
    qty?: number
    seqCrossNumber?: number
    seqNumber?: number
    sizeId?: string
    sizeName?: string
    sourceBillNo?: string
    spefId?: string
    spefName?: string
    styleId?: string
    styleName?: string
    taxAmount?: number
    taxFamt?: number
    taxPrice?: number
    taxRate?: number
    twistId?: string
    twistName?: string
    unitId?: string
    unitName?: string
    whCodeId?: string
    whCodeName?: string
    whLcId?: string
    whLcName?: string
    [property: string]: any
  }
  interface OrderItem {
    asc?: boolean
    column?: string
    [property: string]: any
  }

  /**
   * StorePurchReportParam
   */
  export interface PurchaseInBoundRewindSummary {
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 单据开始日期
     */
    beginDocDate?: string
    /**
     * 物料颜色
     */
    colorId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 单据结束日期
     */
    endDocDate?: string
    /**
     * 分组字段
     */
    groupByField?: string[]
    /**
     * 物料
     */
    itemId?: string
    /**
     * 货品类型
     */
    itemTypeId?: string
    id: string
    /**
     * 供应商
     */
    materialSupplierId?: string
    pageSize?: number
    /**
     * 任务单id
     */
    prodOrderId?: string
    scopeStr?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    /**
     * 发出仓库
     */
    whId?: string
    [property: string]: any
  }

  /**
   * StorePurchReportParam
   */
  export interface WorkshopPickupShortageSummary {
    /**
     * 任务单号
     */
    taskBillNo?: string
    /**
     * 物料编码
     */
    itemCode?: string
    /**
     * 物料名称
     */
    itemName?: string
    /**
     * 物料颜色
     */
    colorId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 规格
     */
    spef?: string
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 物料供应商
     */
    supplierId?: string
    /**
     * 单位
     */
    unit?: string
    /**
     * 需求数
     */
    requireQty?: number
    /**
     * 领料数
     */
    pickupQty?: number
    /**
     * 退料数
     */
    returnQty?: number
    /**
     * 欠数
     */
    shortageQty?: number
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 仓库ID
     */
    whId?: string
    [property: string]: any
  }

  export interface WorkshopPickupRewindSummary {
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 单据开始日期
     */
    beginDocDate?: string
    /**
     * 物料颜色
     */
    colorId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 单据结束日期
     */
    endDocDate?: string
    /**
     * 分组字段
     */
    groupByField?: string[]
    /**
     * 物料
     */
    itemId?: string
    /**
     * 货品类型
     */
    itemTypeId?: string
    /**
     * 供应商
     */
    materialSupplierId?: string
    id: string
    /**
     * 任务单id
     */
    prodOrderId?: string
    scopeStr?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 接收仓库
     */
    whCodeId?: string
    /**
     * 发出仓库
     */
    whId?: string
    [property: string]: any
  }

  /**
   * SewingSchedulingReportParam
   */
  export interface SewingSchedulingIssuingSummary {
    /**
     * 单据开始日期
     */
    beginDocDate?: string
    /**
     * 排单单号
     */
    billNo?: string
    /**
     * 物料颜色
     */
    colorId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 单据结束日期
     */
    endDocDate?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 分组字段
     */
    groupByField?: string[]
    id: string
    /**
     * 货号
     */
    itemId?: string
    /**
     * 任务单id
     */
    prodOrderId?: string
    scopeStr?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    [property: string]: any
  }
  interface ProduceStampIssueCard {
    approvalChkMode?: string
    approvalStepId?: string
    auditorId?: string
    auditReferrerId?: string
    auditTime?: string
    billNo: string
    chkdtlId?: string
    compId: string
    createBy: string
    createTime: string
    dataFlag?: string
    delIds?: string[]
    deptId?: string
    description?: string
    docDate: string
    docStatus: string
    dtlList?: ProduceStampIssueCardDtl[]
    id: string
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type ProduceStampIssueCardRequestParams = Partial<PartialArrayFields<ProduceStampIssueCard>>

  interface ProduceStampIssueCardDtl {
    barcode: string
    rfidId?: string
    colorId?: string
    colorName?: string
    dressBarcode?: string
    fontId?: string
    fontName?: string
    id: string
    itemId: string
    itemCode?: string
    itemName?: string
    masId: string
    memo?: string
    partsId?: string
    partsName?: string
    prodOrderId: string
    prodOrderNo?: string
    qty: number
    seqCrossNumber?: number
    seqNumber?: number
    sizeId?: string
    sizeName?: string
    styleId?: string
    styleName?: string
    unitId?: string
    unitName?: string
    [property: string]: any
  }

  /**
   * ProdProdSchedulingAdjustment
   */
  export interface ProduceSchedulingAdjustment {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 下单组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 下单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    /**
     * 染色Id
     */
    dyeIds?: string
    /**
     * 染色工艺
     */
    dyeingProcessId?: string
    /**
     * 打印染色备注
     */
    dyeMemo?: string
    /**
     * 成品程序号
     */
    fdProgramId?: string
    /**
     * 提字色
     */
    fontId?: string
    id: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 品名
     */
    itemName?: string
    /**
     * 下机长度
     */
    logoutHeight?: string
    /**
     * 下机时间/s
     */
    logoutTime?: number
    /**
     * 下机克重/g
     */
    logoutWeight?: number
    /**
     * 下机腰宽
     */
    logoutWidth?: string
    /**
     * 机器尺寸
     */
    mcSizeId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * PO号
     */
    poNo?: string
    /**
     * 生产组织
     */
    prodCompId?: string
    /**
     * 生产部门
     */
    prodDeptId?: string
    /**
     * 生产单号
     */
    prodOrderId?: string
    /**
     * 计划排单单号
     */
    prodSchedulingBillNo?: string
    /**
     * 生产排单明细Id
     */
    prodSchedulingDtlId?: string
    /**
     * 调整数量
     */
    qty?: number
    /**
     * 排单数量
     */
    schdQty?: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 来源Id
     */
    sourceId?: string
    /**
     * 标准框数量
     */
    stdFrameQty?: number
    /**
     * 花型
     */
    styleId?: string
    /**
     * 系统唯一ID
     */
    sysUniqueId?: string
    /**
     * 任务单明细id
     */
    taskDtlId?: string
    /**
     * 任务单来源明细Id
     */
    taskSourceDtlIds?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 织造配比Id
     */
    weavingRatioId?: string
    /**
     * 前后道 1->前道 3->后道
     */
    workSection?: string
    [property: string]: any
  }

  /**
   * WeavingPatrol
   */
  export interface ProduceWeavingPatrol {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    auditTime?: string
    /**
     * 机台计划条码
     */
    barcode?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 班次
     */
    clsId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    createTime?: string
    /**
     * 次品
     */
    defectiveQty?: number
    /**
     * 制单部门
     */
    deptId?: string
    docDate: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 染色工艺ID
     */
    dyeIds?: string
    /**
     * 染色工艺
     */
    dyeingProcessId?: string
    /**
     * 打印染色备注
     */
    dyeMemo?: string
    /**
     * 巡检员
     */
    empId?: string
    /**
     * 程序号ID
     */
    fdProgramId?: string
    /**
     * 提字色
     */
    fontId?: string
    id: string
    /**
     * 产品Id
     */
    itemId?: string
    /**
     * 下机长度
     */
    logoutHeight?: string
    /**
     * 下机时间/s
     */
    logoutTime?: number
    /**
     * 克重/g
     */
    logoutWeight?: number
    /**
     * 下机腰宽
     */
    logoutWidth?: string
    /**
     * 机台
     */
    mcId?: string
    /**
     * 机台计划从表Id
     */
    mcPlanDtlId?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * 生产单Id
     */
    prodOrderId?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 机台计划单从表ID
     */
    sourceId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表Id
     */
    taskDtlId?: string
    /**
     * 任务源单从表IDs
     */
    taskSourceDtlIds?: string
    /**
     * 小组
     */
    teamId?: string
    /**
     * 基本单位
     */
    unitId?: string
    /**
     * 修改人
     */
    updateBy?: string
    updateTime?: string
    /**
     * 废品
     */
    wasteQty?: number
    /**
     * 织造配比Id
     */
    weavingRatioId?: string
    [property: string]: any
  }

  /**
   * ProdMachinePatrolPlanAddForm
   */
  export interface ProduceMachinePatrolPlan {
    /**
     * 审批检查模式
     */
    approvalChkMode?: string
    /**
     * 审批步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核交办人
     */
    auditReferrerId?: string
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核记录Id
     */
    chkdtlId?: string
    /**
     * 机台
     */
    clsId?: string
    /**
     * 公司
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    createTime?: string
    /**
     * 需要删除的从表数据id
     */
    delIds?: string[]
    /**
     * 部门
     */
    deptId?: string
    /**
     * 描述
     */
    description?: string
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 从表数据
     */
    dtlList?: ProduceMachinePatrolPlanDtl[]
    endTime?: string
    id: string
    startTime?: string
    /**
     * 任务源单从表IDs
     */
    taskSourceDtlIds?: string
    /**
     * 修改人
     */
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type ProduceMachinePatrolPlanRequestParams = Partial<PartialArrayFields<ProduceMachinePatrolPlan>>

  /**
   * com.tp.future.plan.model.ProdMachinePatrolPlanDtl
   *
   * ProdMachinePatrolPlanDtl
   */
  export interface ProduceMachinePatrolPlanDtl {
    /**
     * 巡检员
     */
    equpEmpId?: string
    id?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 机台id
     */
    mcId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    [property: string]: any
  }

  /**
   * ProdMachinePatrolRegiste
   */
  export interface ProduceMachinePatrolRegister {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    auditTime?: string
    /**
     * 机台计划条码
     */
    barcode?: string
    /**
     * 排单单号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 班次
     */
    clsId: string
    /**
     * 所属组织
     */
    compId: string
    /**
     * 创建人
     */
    createBy?: string
    createTime?: string
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    docDate?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    /**
     * 巡检员
     */
    equpEmpId: string
    id: string
    /**
     * 机台id
     */
    mcId: string
    /**
     * 织造机台巡检计划从表ID
     */
    sourceId?: string
    /**
     * 修改人
     */
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  /**
   * WeavingProcessPriceChangeAddFrom
   */
  export interface ProduceWeavingProcessPriceAdjustment {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 需要删除的子表数据
     */
    delIds?: string[]
    /**
     * 制单部门
     */
    deptId: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 子表数据
     */
    dtlList?: ProduceWeavingProcessPriceAdjustmentDtl[]
    /**
     * 结束日期
     */
    endTime: string
    id: string
    /**
     * 菜单id
     */
    menuId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 开始日期
     */
    startTime: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type ProduceWeavingProcessPriceAdjustmentRequestParams = Partial<
    PartialArrayFields<ProduceWeavingProcessPriceAdjustment>
  >

  /**
   * com.tp.future.plan.model.WeavingProcessPriceChangeDtl
   *
   * WeavingProcessPriceChangeDtl
   */
  export interface ProduceWeavingProcessPriceAdjustmentDtl {
    /**
     * 次品率%
     */
    defectiveRate?: number
    /**
     * 废品率%
     */
    errorRate?: number
    id?: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 配件
     */
    partsId?: string
    /**
     * 工序
     */
    procedureId?: string
    /**
     * 工价
     */
    processPrice?: number
    /**
     * 生产订单ID
     */
    prodOrderId?: string
    /**
     * 程序号
     */
    programId?: string
    /**
     * 序号
     */
    seqNumber?: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 针耗
     */
    stitchRate?: number
    /**
     * 任务详情ID
     */
    taskDtlIds?: string
    [property: string]: any
  }

  /**
   * ProdWeavingYieldParam
   */
  export interface ProduceWeavingYield {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 机台计划条码
     */
    barcode?: string
    /**
     * 单据开始日期
     */
    beginDocDate?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 班次
     */
    clsId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 次品
     */
    defectiveQty?: number
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    dyeingProcessId?: string
    /**
     * 打印染色备注
     */
    dyeMemo?: string
    /**
     * 员工
     */
    empId?: string
    /**
     * 单据结束日期
     */
    endDocDate?: string
    /**
     * 误差
     */
    errorQty?: number
    /**
     * 程序号ID
     */
    fdProgramId?: string
    /**
     * 提字色
     */
    fontId?: string
    id: string
    itemCode?: string
    /**
     * 产品ID
     */
    itemId?: string
    itemName?: string
    /**
     * 下机长度
     */
    logoutHeight?: string
    /**
     * 下机时间/s
     */
    logoutTime?: number
    /**
     * 克重/g
     */
    logoutWeight?: number
    /**
     * 下机腰宽
     */
    logoutWidth?: string
    /**
     * 机台
     */
    mcId?: string
    /**
     * 机台计划从表Id
     */
    mcPlanDtlId?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * 工序
     */
    procedureId?: string
    /**
     * 生产单号id
     */
    prodOrderId?: string
    prodOrderNo?: string
    /**
     * 数量
     */
    qty?: number
    scopeStr?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表Id
     */
    taskDtlId?: string
    /**
     * 小组
     */
    teamId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 织造条码
     */
    weavingBarcode?: string
    /**
     * 扎号
     */
    weavingMark?: string
    /**
     * 织造配比Id
     */
    weavingRatioId?: string
    [property: string]: any
  }

  /**
   * ProdWeavingYieldParam
   */
  export interface ProduceWeavingYieldSalary {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 机台计划条码
     */
    barcode?: string
    /**
     * 单据开始日期
     */
    beginDocDate?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 班次
     */
    clsId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 次品
     */
    defectiveQty?: number
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    dyeingProcessId?: string
    /**
     * 打印染色备注
     */
    dyeMemo?: string
    /**
     * 员工
     */
    empId?: string
    /**
     * 单据结束日期
     */
    endDocDate?: string
    /**
     * 误差
     */
    errorQty?: number
    /**
     * 程序号ID
     */
    fdProgramId?: string
    /**
     * 提字色
     */
    fontId?: string
    id: string
    itemCode?: string
    /**
     * 产品ID
     */
    itemId?: string
    itemName?: string
    /**
     * 下机长度
     */
    logoutHeight?: string
    /**
     * 下机时间/s
     */
    logoutTime?: number
    /**
     * 克重/g
     */
    logoutWeight?: number
    /**
     * 下机腰宽
     */
    logoutWidth?: string
    /**
     * 机台
     */
    mcId?: string
    /**
     * 机台计划从表Id
     */
    mcPlanDtlId?: string
    menuId?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * 工序
     */
    procedureId?: string
    /**
     * 生产单号id
     */
    prodOrderId?: string
    prodOrderNo?: string
    /**
     * 数量
     */
    qty?: number
    scopeStr?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表Id
     */
    taskDtlId?: string
    /**
     * 小组
     */
    teamId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 织造条码
     */
    weavingBarcode?: string
    /**
     * 扎号
     */
    weavingMark?: string
    /**
     * 织造配比Id
     */
    weavingRatioId?: string
    [property: string]: any
  }

  type TempTableColumn = {
    align: string
    checked: boolean
    colspan: number
    fixed: boolean
    field?: string
    renderFormatter?: string
    rowspan?: number
    tableQRCodeLevel?: number
    tableSummary?: string
    tableSummaryTitle?: boolean
    title?: string
    width?: number
    [property: string]: any
  }

  /**
   * IncomingInspectionTemplateAddForm
   */
  export interface QualityInspectionTemplate {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    createTime?: string
    /**
     * 需要删除的从表数据
     */
    delIds?: string[]
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    docDate: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 从表数据
     */
    dtlList?: QualityInspectionTemplateDtl[]
    id: string
    /**
     * 是否默认0否 1是
     */
    isDefault?: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 菜单id
     */
    menuId?: string
    /**
     * 模板名称
     */
    name?: string
    /**
     * 作废人
     */
    nullifyId?: string
    nullifyTime?: string
    /**
     * 修改人
     */
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type QualityInspectionTemplateRequestParams = Partial<
    PartialArrayFields<QualityInspectionTemplate>
  >

  /**
   * com.tp.future.plan.model.IncomingInspectionTemplateDtl
   *
   * IncomingInspectionTemplateDtl
   */
  export interface QualityInspectionTemplateDtl {
    /**
     * 检验项目
     */
    checkProject?: string
    /**
     * 标准要求
     */
    checkStandard?: string
    id?: string
    /**
     * 是否合格（0合格 1不合格 2其他）
     */
    isQualified?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 项目分类
     */
    projectType?: string
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 使用工具
     */
    useTools?: string
    [property: string]: any
  }

  /**
   * IqcIncomingCheckAddForm
   */
  export interface QualityIqcInBoundInspection {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核人ID（
     */
    auditReferrerId?: string
    auditTime?: string
    /**
     * 规格型号
     */
    batchId?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 检查方式
     */
    checkMethod?: string
    /**
     * 检查类型
     */
    checkType?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    createTime?: string
    /**
     * 供应商
     */
    cusId?: string
    /**
     * 需要删除的从表数据
     */
    delIds?: string[]
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    docDate: string
    /**
     * 审批状态
     */
    docStatus: string
    /**
     * 从表数据
     */
    dtlList?: QualityIqcInBoundInspectionDtl[]
    id: string
    /**
     * 附件
     */
    imgList?: FileDto[]
    /**
     * 入库模板
     */
    incomingTemplateId?: string
    /**
     * 附件是否存在更新 1是 2否
     */
    isUpate?: number
    /**
     * 物料
     */
    itemId?: string
    /**
     * 货品类型
     */
    itemTypeId?: string
    /**
     * 进料类别
     */
    materialCategory?: string
    /**
     * 菜单id
     */
    menuId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    nullifyTime?: string
    /**
     * 检查数量
     */
    qty?: number
    /**
     * 销售订单号
     */
    saleBillNo?: string
    /**
     * 修改人
     */
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type QualityIqcInBoundInspectionRequestParams = Partial<PartialArrayFields<IqcInBoundCheck>>

  /**
   * com.tp.future.plan.model.IqcIncomingCheckDtl
   *
   * IqcIncomingCheckDtl
   */
  export interface QualityIqcInBoundInspectionDtl {
    /**
     * 检查结果
     */
    checkResult?: string
    id?: string
    checkProject?: string
    /**
     * 标准要求
     */
    checkStandard?: string
    /**
     * 是否合格（0合格 1不合格 2其他）
     */
    isQualified?: string
    /**
     * 项目分类
     */
    projectType?: string
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 使用工具
     */
    useTools?: string
    /**
     * 入库检验从表id
     */
    incomingTemplateDtlId?: string
    /**
     * 主表id
     */
    masId?: string
    seqNumber: number
    [property: string]: any
  }

  /**
   * com.tp.future.plan.dto.IqcCheckImgDto
   *
   * IqcCheckImgDto
   */
  export interface FileDto {
    /**
     * 文件名称
     */
    imgName?: string
    /**
     * 文件地址
     */
    imgUrl?: string
    [property: string]: any
  }

  /**
   * OqcOutCheckAddForm
   */
  export interface QualityOqcOutBoundInspection {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核人ID
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 规格型号
     */
    batchId?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 检验员
     */
    checkEmpId?: string
    /**
     * 检验标准（1依图纸 2依客户样品 3依作业标准书，4依客户要求）
     */
    checkStandard?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 客户
     */
    cusId?: string
    /**
     * 需要删除的从表数据
     */
    delIds?: string[]
    /**
     * 部门
     */
    deptId?: string
    /**
     * 备注
     */
    description?: string
    /**
     * 单据日期
     */
    docDate: string
    /**
     * 单据状态
     */
    docStatus: string
    /**
     * 从表数据
     */
    dtlList?: QualityOqcOutBoundInspectionDtl[]
    id: string
    /**
     * 附件
     */
    imgList?: FileDto[]
    /**
     * 判断结果
     */
    isQualified?: string
    /**
     * 附件是否存在更新 1是 2否
     */
    isUpate?: string
    /**
     * 产品
     */
    itemId?: string
    /**
     * 菜单id
     */
    menuId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 订单数量
     */
    orderQty?: number
    /**
     * 出货数量
     */
    outQty?: number
    /**
     * 返工结果0合格 1不合格
     */
    reworkCheck?: string
    /**
     * 返工人员
     */
    reworkEmpId?: string
    /**
     * 抽样数量
     */
    sampleQty?: number
    /**
     * 处理方案 1出货 2供应商返工 3我方返工 4特采
     */
    solution?: string
    /**
     * 主管
     */
    supervisorId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type QualityOqcOutBoundInspectionRequestParams = Partial<
    PartialArrayFields<QualityOqcOutBoundInspection>
  >

  /**
   * com.tp.future.plan.model.IqcInBoundCheckDtl
   *
   * IqcInBoundCheckDtl
   */
  export interface QualityOqcOutBoundInspectionDtl {
    /**
     * 检验项目
     */
    checkProject?: string
    /**
     * 检验结果
     */
    checkResult?: string
    /**
     * 不良品
     */
    defectiveProduct?: string
    id?: string
    /**
     * 主表id
     */
    masId?: string
    seqNumber: number
    /**
     * 合格率
     */
    passRate?: string
    [property: string]: any
  }

  /**
   * OqcOutCheckParam
   */
  export interface SaleOrderForQualityInspection {
    /**
     * 规格型号
     */
    batchId?: string
    /**
     * 单据开始日期
     */
    beginDocDate?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 检验员
     */
    checkEmpId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 客户
     */
    cusId?: string
    /**
     * 部门
     */
    deptId?: string
    /**
     * 单据状态
     */
    docStatus: string
    /**
     * 单据结束日期
     */
    endDocDate?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 产品
     */
    itemId?: string
    pageSize?: number
    /**
     * 返工人员
     */
    reworkEmpId?: string
    /**
     * 主管
     */
    supervisorId?: string
    [property: string]: any
  }

  /**
   * IqcIncomingCheckParam
   */
  export interface PurchaseOrderForQualityInspection {
    /**
     * 规格型号
     */
    batchId?: string
    /**
     * 单据开始日期
     */
    beginDocDate?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 检查方式
     */
    checkMethod?: string
    /**
     * 检查类型
     */
    checkType?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 供应商
     */
    cusId?: string
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 审批状态
     */
    docStatus: string
    /**
     * 单据结束日期
     */
    endDocDate?: string
    id: string
    /**
     * 入库模板
     */
    incomingTemplateId?: string
    /**
     * 物料
     */
    itemId: string
    /**
     * 货品类型
     */
    itemTypeId: string
    /**
     * 进料类别
     */
    materialCategory?: string
    /**
     * 菜单id
     */
    menuId?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 检查数量
     */
    qty?: number
    /**
     * 销售订单号
     */
    saleBillNo?: string
    [property: string]: any
  }

  type ProdOrder = {
    prodOrderId?: string
    prodOrderNo?: string
    itemId?: string
    itemCode?: string
    itemName?: string
    [property: string]: any
  }

  /**
   * QltGrp
   */
  export interface QualityFlawType {
    /**
     * 编码
     */
    code?: string
    /**
     * 创建人
     */
    createBy?: string
    createTime?: string
    id: string
    /**
     * 菜单id
     */
    menuId?: string
    /**
     * 名称
     */
    name: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 备注
     */
    remark?: string
    /**
     * 状态
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  /**
   * BasePurchWh
   */
  export interface PurchaseWarehouse {
    /**
     * 创建人
     */
    createBy?: string
    createTime?: string
    id: string
    /**
     * 菜单id
     */
    menuId?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 备注
     */
    remark?: string
    /**
     * 状态
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    updateTime?: string
    /**
     * 仓库
     */
    whId: string
    whName?: string
    [property: string]: any
  }

  /**
   * ProdYieldParam
   */
  // 后道产量汇总
  export interface ProduceYieldSummary {
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 条码
     */
    barcode?: string
    /**
     * 筐号
     */
    basketNum?: string
    /**
     * 单据日期
     */
    beginDocDate?: string
    cardIdsList?: string[]
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 班次
     */
    clsId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 次品
     */
    defectiveQty?: number
    /**
     * 制单部门
     */
    deptId?: string
    /**
     * 审批状态
     */
    docStatus?: string
    /**
     * 业务员
     */
    empId?: string
    endDocDate?: string
    /**
     * 误差
     */
    errorQty?: number
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 分组字段
     */
    groupByField?: string[]
    /**
     * 主键ID
     */
    id: string
    docStatus: string
    /**
     * 发卡单号
     */
    issuingDtlBillNo?: string
    /**
     * 发卡从表Id
     */
    issuingDtlId?: string
    /**
     * 产品
     */
    itemId?: string
    itemNo?: string
    keyword?: string
    /**
     * 菜单ID
     */
    menuId?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 部件
     */
    partsId?: string
    /**
     * 工序
     */
    procedureId?: string
    /**
     * 生产单号 打样申请单单据号/销售单(订单号)
     */
    prodOrderNo?: string
    /**
     * 生产单类型 1->大货订单 2->加工单 3->样板单
     */
    prodType?: number
    /**
     * 质检标准id
     */
    qltStdId?: string
    /**
     * 数量
     */
    qty?: number
    /**
     * rfid卡号
     */
    rfidId?: string
    scopeStr?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 来源单据Id 打样申请单/销售单
     */
    sourceBillId?: string
    /**
     * 染色缸号
     */
    stainCylinderNum?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表Id
     */
    taskDtlId?: string
    /**
     * 小组
     */
    teamId?: string
    /**
     * 基本单位
     */
    unitId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 上游单号 打样申请单单据号/销售单(订单号)
     */
    upstreamOrderNo?: string
    /**
     * 工段 1->织造 2->染色 3->缝制 4->包装 5->色检 6->其它
     */
    workSection?: number
    [property: string]: any
  }

  /**
   * ProdWeavingYieldParam
   */
  // 前道产量汇总
  export interface ProofingYieldSummary {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 机台计划条码
     */
    barcode?: string
    /**
     * 单据开始日期
     */
    beginDocDate?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 班次
     */
    clsId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 次品
     */
    defectiveQty?: number
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    docType?: number
    dyeingProcessId?: string
    /**
     * 打印染色备注
     */
    dyeMemo?: string
    /**
     * 员工
     */
    empId?: string
    /**
     * 单据结束日期
     */
    endDocDate?: string
    /**
     * 误差
     */
    errorQty?: number
    /**
     * 程序号ID
     */
    fdProgramId?: string
    /**
     * 提字色
     */
    fontId?: string
    /**
     * 分组字段
     */
    groupByField?: string[]
    id: string
    itemCode?: string
    /**
     * 产品ID
     */
    itemId?: string
    itemName?: string
    /**
     * 下机长度
     */
    logoutHeight?: string
    /**
     * 下机时间/s
     */
    logoutTime?: number
    /**
     * 克重/g
     */
    logoutWeight?: number
    /**
     * 下机腰宽
     */
    logoutWidth?: string
    /**
     * 机台
     */
    mcId?: string
    /**
     * 机台计划从表Id
     */
    mcPlanDtlId?: string
    menuId?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 部件
     */
    partsId?: string
    /**
     * 工序
     */
    procedureId?: string
    /**
     * 生产单号id
     */
    prodOrderId?: string
    prodOrderNo?: string
    /**
     * 数量
     */
    qty?: number
    scopeStr?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 任务单从表Id
     */
    taskDtlId?: string
    /**
     * 小组
     */
    teamId?: string
    /**
     * 单位
     */
    unitId?: string
    /**
     * 织造条码
     */
    weavingBarcode?: string
    /**
     * 扎号
     */
    weavingMark?: string
    /**
     * 织造配比Id
     */
    weavingRatioId?: string
    [property: string]: any
  }

  /**
   * ProduceWeavingIssueCard
   */
  export interface ProduceWeavingIssueCard {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 排单单号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 排单组织
     */
    compId: string
    /**
     * 创建人
     */
    createBy: string
    /**
     * 创建时间
     */
    createTime: string
    dataFlag?: string
    /**
     * 需要删除的子表数据
     */
    delIds?: string[]
    /**
     * 排单部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    dtlList?: ProduceSewingSchedulingDtl[]
    /**
     * 主键id
     */
    id: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type ProduceWeavingIssueCardRequestParams = Partial<PartialArrayFields<ProduceWeavingIssueCard>>

  /**
   * DepartmentProcess
   */
  interface DepartmentProcess {
    /**
     * 代号
     */
    code?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 模糊搜索key
     */
    keyword?: string
    /**
     * 名称
     */
    name: string
    /**
     * 描述
     */
    remark?: string
    /**
     * 状态（1正常 0停用）
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type DepartmentProcessRequestParams = Partial<DepartmentProcess>

  /**
   * BaseCommentModel
   */
  interface BaseCommentModel {
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 染色工艺要求
     */
    dyeMemo?: string
    /**
     * id
     */
    id?: string
    /**
     * 注意事项
     */
    notes?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type BaseCommentModelRequestParams = Partial<BaseCommentModel>

  /**
   * ProdMaterialBomModifyAddForm
   */
  export interface ProduceMaterialBomModify {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属公司
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 需要删除的从表数据
     */
    delIds?: string[]
    /**
     * 所属部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效 7->作废
     */
    docStatus: string
    /**
     * 从表数据
     */
    dtlList?: ProduceMaterialBomModifyDtl[]
    id: string
    /**
     * 生产货号id
     */
    itemId?: string
    /**
     * 生产订单ID
     */
    prodMasId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type ProduceMaterialBomModifyRequestParams = Partial<PartialArrayFields<ProduceMaterialBomModify>>

  /**
   * com.tp.future.plan.model.ProdMaterialBomModifyDtl
   *
   * ProdMaterialBomModifyDtl
   */
  export interface ProduceMaterialBomModifyDtl {
    /**
     * 批号
     */
    batchNumberId?: string
    /**
     * BOM批号
     */
    bomBatchNumberId?: string
    /**
     * BOM材料供应商
     */
    bomMaterialSupplierId?: string
    /**
     * BOM用量(g)
     */
    bomQty?: number
    /**
     * BOM比例(%)
     */
    bomRate?: number
    /**
     * BOM捻向
     */
    bomTwistId?: string
    /**
     * 产品颜色
     */
    colorId?: string
    /**
     * 杯码
     */
    cupCodeId?: string
    /**
     * 提字色
     */
    fontId?: string
    id?: string
    /**
     * 生产货号Id
     */
    itemId?: string
    /**
     * 主表Id
     */
    masId?: string
    /**
     * 物料颜色
     */
    materialColorId?: string
    /**
     * 物料Id
     */
    materialItemId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 部件
     */
    partsId?: string
    /**
     * 生产订单主表ID
     */
    prodMasId?: string
    /**
     * 用量(g)
     */
    qty?: number
    /**
     * 比例(%)
     */
    rate?: number
    /**
     * 织造配比Id
     */
    ratioUniqueId?: string
    /**
     * BOM序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 系统唯一标识
     */
    sysUniqueId?: string
    /**
     * 穿纱方式
     */
    threadingMethod?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 基本单位
     */
    unitId?: string
    /**
     * 织造配比
     */
    weavingRatioId?: string
    [property: string]: any
  }

  interface WarehouseRdsSummary {
    billName?: string
    billNo?: string
    itemTypeName?: string
    whName?: string
    whCodeName?: string
    prodOrderNo?: string
    itemId?: string
    itemCode?: string
    itemName?: string
    colorId?: string
    colorName?: string
    sizeId?: string
    sizeName?: string
    styleId?: string
    styleName?: string
    twistId?: string
    twistName?: string
    id: string
    materialSupplierId?: string
    materialSupplierName?: string
    transferInQty?: number
    transferOutQty?: number
    lossQty?: number
    financeQty?: number
    openingQty?: number
    [property: string]: any
  }

  /**
   * ProdWeavingType
   */
  export interface WeavingTypePrice {
    /**
     * 针耗
     */
    consumption?: number
    /**
     * 制单人
     */
    createBy?: string
    /**
     * 制单时间
     */
    createTime?: string
    /**
     * 次品率
     */
    defectRate?: number
    /**
     * 主键ID
     */
    id: string
    /**
     * 工价
     */
    price?: number
    /**
     * 备注
     */
    remark?: string
    /**
     * 废品率
     */
    scrapRate?: number
    /**
     * 状态
     */
    status: string
    /**
     * 织造类型
     */
    type?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }
  /**
   * PurchMaterialOrderModifyForm
   */
  export interface PurchaseOrderModify {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 币种
     */
    curryId?: string
    /**
     * 需要删除的从表数据
     */
    delIds?: string[]
    /**
     * 申购部门
     */
    deptId?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 单据日期
     */
    docDate: string
    /**
     * 审批状态 0->未生效 1->审核中 2->已生效
     */
    docStatus: string
    /**
     * 从表数据
     */
    dtlList?: PurchaseOrderModifyDtl[]
    id: string
    /**
     * 产品类型
     */
    itemTypeId?: string
    /**
     * 作废人
     */
    nullifyId?: string
    /**
     * 作废时间
     */
    nullifyTime?: string
    /**
     * 采购员
     */
    purchasingId?: string
    /**
     * 采购计划单Id
     */
    purrchPlanBillId?: string
    /**
     * 采购计划单号
     */
    purrchPlanBillNo?: string
    /**
     * 采购订单id
     */
    sourceId?: string
    /**
     * 申购类型 1->订单需求 2->补料需求 3->样板需求
     */
    subscribeType?: string
    /**
     * 供应商Id
     */
    supplierId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  type PurchaseOrderModifyRequestParams = Partial<PartialArrayFields<PurchaseOrderModifyDtl>>

  /**
   * com.tp.future.plan.model.PurchMaterialOrderModifyDtl
   *
   * PurchMaterialOrderModifyDtl
   */
  export interface PurchaseOrderModifyDtl {
    /**
     * 批号
     */
    batchId?: string
    /**
     * 横排序号
     */
    bomBatchId?: string
    /**
     * 横排序号
     */
    bomSupplierId?: string
    /**
     * 产品颜色
     */
    colorId?: string
    /**
     * 金额
     */
    famt?: number
    id?: string
    /**
     * 产品Id
     */
    itemId?: string
    /**
     * 损耗数量
     */
    lossesQty?: number
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 材料剂量Id
     */
    mateDosageIds?: string
    /**
     * 颜色
     */
    materialColorId?: string
    /**
     * 物料
     */
    materialItemId?: string
    /**
     * 材料供应商
     */
    materialSupplierId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 申购数
     */
    planQty?: number
    /**
     * 单价
     */
    price?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 采购计划单从表Id
     */
    purrchPlanDtlIds?: string
    /**
     * 采购数量
     */
    qty?: number
    /**
     * 损耗%
     */
    rate?: number
    /**
     * 横排序号
     */
    seqCrossNumber?: number
    /**
     * 序号
     */
    seqNumber?: number
    /**
     * 规格
     */
    spefId?: string
    /**
     * 库存数
     */
    stockQty?: number
    /**
     * 税额
     */
    taxAmount?: number
    /**
     * 含税金额
     */
    taxFamt?: number
    /**
     * 含税单价
     */
    taxPrice?: number
    /**
     * 税率
     */
    taxRate?: number
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 采购单位
     */
    unitId?: string
    [property: string]: any
  }

  /**
   * UserManual
   */
  export interface SystemHelpManual {
    /**
     * 内容
     */
    content?: string
    /**
     * 创建人
     */
    createBy?: string
    createByName?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 说明
     */
    description?: string
    /**
     * 主键ID
     */
    id: string
    /**
     * 附件
     */
    // imgList?: BaseImg[]
    /**
     * 菜单id
     */
    menuId?: string
    /**
     * 标题
     */
    title: string
    /**
     * 更新人
     */
    updateBy?: string
    updateByName?: string
    /**
     * 更新时间
     */
    updateTime?: string
    [property: string]: any
  }
  /**
   * BaseTechnicalExpertise
   */
  export interface BaseTechnicalExpertise {
    /**
     * 底薪
     */
    baseSalary?: number
    /**
     * 提成基数
     */
    commissionBase?: number
    /**
     * 创建人
     */
    createBy?: string
    createByName?: string
    createTime?: string
    id: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 状态
     */
    status: string
    /**
     * 技术等级
     */
    technicalLevel?: number
    /**
     * 修改人
     */
    updateBy?: string
    updateByName?: string
    updateTime?: string
    [property: string]: any
  }

  /**
   * BaseMonthlySamplePayAddForm
   */
  export interface BaseMonthlySamplePay {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审批交办人
     */
    auditReferrerId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审批记录
     */
    chkdtlId?: string
    /**
     * 创建人
     */
    createBy?: string
    createTime?: string
    /**
     * 需要删除的从表数据
     */
    delIds?: string[]
    docDate: string
    /**
     * 单据状态
     */
    docStatus: string
    /**
     * 从表数据
     */
    dtlList?: BaseMonthlySamplePayDtl[]
    id: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 更修人
     */
    updateBy?: string
    updateTime?: string
    [property: string]: any
  }

  type BaseMonthlySamplePayRequestParams = Partial<PartialArrayFields<BaseMonthlySamplePay>>

  /**
   * com.tp.future.baseInfos.model.BaseMonthlySamplePayDtl
   *
   * BaseMonthlySamplePayDtl
   */
  export interface BaseMonthlySamplePayDtl {
    /**
     * 基数
     */
    baseRate?: number
    /**
     * 员工ID
     */
    empId?: string
    id?: string
    /**
     * 主表id
     */
    masId?: string
    /**
     * 序号
     */
    seqNumber: number
    /**
     * 技级ID
     */
    technicalExpertiseId?: string
    /**
     * 出勤率
     */
    workRate?: number
    [property: string]: any
  }

  /**
   * BaseEmpExpertise
   */
  export interface BaseEmpExpertise {
    /**
     * 创建人
     */
    createBy?: string
    createByName?: string
    createTime?: string
    /**
     * 员工ID
     */
    empId?: string
    empName?: string
    id: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 技术等级资料ID
     */
    technicalExpertiseId?: string
    [property: string]: any
  }

  /**
   * ProofPatternComparisonTable
   *
   * com.tp.future.proofing.model.ProofPatternComparisonTable
   */
  export interface ProofingMasterComparison {
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 主键id
     */
    id: string
    itemCode?: string
    /**
     * 货品id
     */
    itemId?: string
    itemName?: string
    proofUserIdList?: ProofingMasterComparison[]
    /**
     * 修改人
     */
    updateBy?: string
    updateByName?: string
    /**
     * 修改时间
     */
    updateTime?: string
    /**
     * 打样大师傅用户ID
     */
    userId?: string
    userName?: string
    [property: string]: any
  }

  /**
   * DormitoryRoomType
   */
  export interface RoomType {
    /**
     * 房间面积（平方米）
     */
    area?: number
    /**
     * 标准容纳人数
     */
    capacity?: number
    /**
     * 创建人
     */
    createBy?: string
    createByName?: string
    createTime?: string
    /**
     * 适用性别 0女 1男 2夫妻
     */
    gender?: string
    /**
     * 是否配备空调
     */
    hasAirconditioner?: string
    /**
     * 是否有阳台
     */
    hasBalcony?: string
    /**
     * 是否有独立卫生间 1是 0否
     */
    hasPrivateBathroom?: string
    /**
     * 是否配备热水器
     */
    hasWaterheater?: string
    id: string
    /**
     * 菜单Id
     */
    menuId?: string
    /**
     * 房型名称
     */
    name: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 备注
     */
    remark?: string
    /**
     * 启用状态：0->禁用；1->启用
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    updateByName?: string
    updateTime?: string
    [property: string]: any
  }

  /**
   * DormitoryRoom
   */
  export interface RoomInfo {
    /**
     * 楼栋号
     */
    buildingId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 当前入住人数 (不可编辑)
     */
    currentOccupancy?: number
    /**
     * 主键id
     */
    id: string
    /**
     * 菜单Id
     */
    menuId?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 备注
     */
    remark?: string
    /**
     * 房间号
     */
    roomNumber: string
    /**
     * 宿舍状态：0空闲，1占用，2已满，默认0
     */
    roomStatus: string
    /**
     * 房型Id
     */
    roomTypeId?: string
    /**
     * 启用状态：0禁用，1启用，默认1
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * DormitoryCheckin
   */
  export interface RoomCheckIn {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    biilNo: string
    /**
     * 入住日期
     */
    checkinDate?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    docStatus: string
    /**
     * 押金
     */
    deposit?: number
    /**
     * 员工id
     */
    empId?: string
    /**
     * 是否有押金：0->否；1->是 默认0
     */
    hasDeposit?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 菜单ID
     */
    menuId?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 备注
     */
    remark?: string
    /**
     * 房间号
     */
    roomNumberId: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * DormitoryBuilding
   */
  export interface RoomFloor {
    /**
     * 编码
     */
    code?: string
    /**
     * 创建人
     */
    createBy?: string
    createByName?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 菜单Id
     */
    menuId?: string
    /**
     * 名称
     */
    name: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 备注
     */
    remark?: string
    /**
     * 启用状态：0->禁用；1->启用 默认启用
     */
    status: string
    /**
     * 修改人
     */
    updateBy?: string
    updateByName?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * BaseEnclosureParam
   */
  export interface FileStorage {
    /**
     * 存储桶名称
     */
    bucketName?: string
    /**
     * 文件id
     */
    enclosureId?: string
    /**
     * 文件夹名称 或者文件名称
     */
    fileName: string
    /**
     * 1存储桶2文件夹3 文件
     */
    fileType?: string
    /**
     * 主键
     */
    id: string
    /**
     * 上级id
     */
    parentId?: string
    /**
     * 操作类型 4查看文件  5删除文件 6下载文件 7更新文件 8更新文件权限
     */
    recordType?: string
    /**
     * 1共享文档类型
     */
    type?: string
    [property: string]: any
  }

  type PublicImg = {
    id: string
    imgUrl: string
    imgId?: string
  }

  /**
   * DormitoryCheckout
   */
  export interface RoomCheckOut {
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 迁出单据号
     */
    biilNo: string
    /**
     * 入住单据号
     */
    checkinBiilNo?: string
    /**
     * 入住日期
     */
    checkinDate?: string
    /**
     * 押金
     */
    checkinDeposit?: number
    /**
     * 是否有押金：0->否；1->是 默认0
     */
    checkinHasDeposit?: string
    /**
     * 入住单据Id
     */
    checkinId?: string
    /**
     * 迁出日期
     */
    checkouDate?: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 逻辑删除 1删除 0正常
     */
    delFlag?: number
    /**
     * 状态
     */
    docStatus: string
    /**
     * 员工id
     */
    empId?: string
    /**
     * 主键id
     */
    id: string
    /**
     * 图片处理
     */
    imgDetailList?: PublicImg[]
    imgList?: string[]
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 迁出原因
     */
    reason?: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 房间号
     */
    roomNumberId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * EmpResignation
   */
  export interface EmployeeResignation {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    docStatus: string
    /**
     * 离职单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 员工id
     */
    empId: string
    /**
     * 主键id
     */
    id: string
    /**
     * 图片
     */
    imageUrl?: string
    /**
     * 备注
     */
    remark?: string
    /**
     * 离职日期
     */
    resignDate: string
    /**
     * 离职原因
     */
    resignReason?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * DormitoryExpense
   */
  export interface RoomExpense {
    /**
     * 实际用水(吨)
     */
    actualColdwater?: number
    /**
     * 实际用电(间)
     */
    actualElectricity?: number
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 逻辑删除 1删除 0正常
     */
    delFlag?: number
    /**
     * 单据日期
     */
    docDate: string
    docStatus: string
    /**
     * 主键id
     */
    id: string
    /**
     * 图片处理
     */
    imgDetailList?: PublicImg[]
    imgList?: string[]
    /**
     * 其它费用
     */
    otherExpense?: number
    /**
     * 备注
     */
    remark?: string
    /**
     * 房间Id
     */
    roomNumberId?: string
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * DormitoryInspection
   */
  export interface RoomSanitation {
    /**
     * 审批流程审批步骤
     */
    approvalChkMode?: string
    /**
     * 审批流程步骤Id
     */
    approvalStepId?: string
    /**
     * 审核人
     */
    auditorId?: string
    /**
     * 审核时间
     */
    auditTime?: string
    /**
     * 单据号
     */
    billNo: string
    /**
     * 审核纪录Id
     */
    chkdtlId?: string
    /**
     * 所属组织
     */
    compId?: string
    /**
     * 创建人
     */
    createBy?: string
    /**
     * 创建时间
     */
    createTime?: string
    /**
     * 逻辑删除 1删除 0正常
     */
    delFlag?: number
    /**
     * 检查日期
     */
    docDate: string
    docStatus: string
    /**
     * 主键id
     */
    id: string
    /**
     * 图片处理
     */
    imgList?: string[]
    /**
     * 备注
     */
    remark?: string
    /**
     * 房间Id
     */
    roomNumberId?: string
    /**
     * 卫生评分
     */
    score?: number
    /**
     * 修改人
     */
    updateBy?: string
    /**
     * 修改时间
     */
    updateTime?: string
    [property: string]: any
  }

  /**
   * ExamineInventoryParam
   */
  export interface ExamineInventory {
    /**
     * 批次号
     */
    batchId?: string
    /**
     * 颜色
     */
    colorId?: string
    /**
     * 提字色
     */
    fontId?: string
    id?: string
    /**
     * 产品ID
     */
    itemId?: string
    /**
     * 供应商
     */
    materialSupplierId?: string
    /**
     * 菜单id
     */
    menuId?: string
    /**
     * 页码
     */
    pageNum?: number
    /**
     * 每页数量
     */
    pageSize?: number
    /**
     * 生产单号id
     */
    prodOrderId?: string
    /**
     * 尺码
     */
    sizeId?: string
    /**
     * 规格
     */
    spefId?: string
    /**
     * 花型
     */
    styleId?: string
    /**
     * 捻向
     */
    twistId?: string
    /**
     * 仓库Id
     */
    whId?: string
    [property: string]: any
  }

  /**
   * com.tp.future.plan.model.ProdOrderWeavingItemLaborCost
   *
   * ProdOrderWeavingItemLaborCost
   */
  export interface ProdOrderWeavingItemLaborCost {
    /**
     * 针耗
     */
    consumption?: number
    /**
     * 次品率
     */
    defectRate?: number
    id?: string
    /**
     * 产品织造工价类型
     */
    itemWeavingType?: string
    itemWeavingTypeName?: string
    /**
     * 主表ID
     */
    masId?: string
    /**
     * 备注
     */
    memo?: string
    /**
     * 部件
     */
    partsId?: string
    partsName?: string
    /**
     * 工价
     */
    price?: number
    /**
     * 废品率
     */
    scrapRate?: number
    [property: string]: any
  }

  type ProofingWeavingItemLaborCost = ProdOrderWeavingItemLaborCost

  export type SelectionAdditionalQueryType = {
    label: string
    key: string
    defaultValue?: string
    type: 'radio'
    options: Option[]
  }
  export type TableCellSelectionProps = {
    field: string
    mapped: string
    rowIndex: number
    label?: string
    placeholder?: string
    align?: 'left' | 'center' | 'right'
    width?: number
    multiple?: boolean
    hideSearch?: boolean
    additionalQuery?: SelectionAdditionalQueryType
    tag?: boolean
    square?: boolean
    labelField?: string
    valueField?: string
    disableCache?: boolean
    extraQuery?: KeyValuePair | ((rowData: RowData) => KeyValuePair)
    renderOptions?: { label: string; key: string }[]
    fallbackOptions?: SelectOption[]
    option?: { type: StringOrNumber }
    disabled: boolean | ((rowData: RowData) => boolean)
    rowData: RowData
    prefixString?: string
    sideValueEvent?: (rowData: RowData, v: RowData) => void
    store: FormCommonStore
    creatable?: boolean | (() => boolean) | ComputedRef<boolean> | Ref<boolean> // 是否允许动态创建选项
    'onUpdate:opened'?: (rowData?: RowData) => void
  }

  export type TableCellUploadProps = {
    field: string
    label?: string
    accept?: string
    maxFiles?: number
    disabled?: boolean | ((rowData: RowData) => boolean)
    rowIndex: number
    width?: number
    rowData: RowData
    onUploadFinish?: (options: { file: UploadFileInfo; files: UploadFileInfo[] }) => void
  }

  export type TableCellTextProps = {
    field: string
    label?: string
    type?: 'text' | 'textarea' | 'password'
    placeholder?: string
    align?: 'left' | 'center' | 'right'
    rowIndex: number
    width?: number
    disabled?: boolean | ((rowData: RowData) => boolean)
    rowData: RowData
    prefixString?: string
    sideValueEvent?: (rowData: RowData, v: string) => void
  }

  export type TableCellNumberProps = {
    field: string
    label?: string
    placeholder?: string
    align?: 'left' | 'center' | 'right'
    rowIndex: number
    min?: number | ((rowData: RowData) => number)
    max?: number | ((rowData: RowData) => number)
    precision?: number
    width?: number
    showButton?: boolean
    sideValueEvent?: (rowData: RowData, v: number) => void
    prefixString?: string
    suffixString?: string
    disabled?: boolean | ((rowData: RowData) => boolean)
    rowData?: RowData
  }
}

export {}
/* eslint-enable @typescript-eslint/no-explicit-any */
