<script setup lang="ts">
import { IconBack } from '@/components/icons';
import SearchConditionSorted from '@/components/SearchConditionSorted.vue';
import { useDialogWithDefaults, useNotificationWithDefaults, useSearchCondition } from '@/lib/composable';
import { calculateTableWidth, getErrMsg, useTableCellProvider } from '@/lib/functions';
import { createNormalColumnWithoutEllipsis, createSelectionColumn, createSortColumn, createTableCellTextEditColumn } from '@/lib/tableColumnCreator';
import dayjs, { ONE_WEEK_AGO_END, ONE_WEEK_AGO_START } from '@/plugins/dayjs';
import router from '@/router';
import { useAuthStore } from '@/stores/app-auth';
import { useBaseDepartmentStore } from '@/stores/base-department';
import { useBaseOrganizationStore } from '@/stores/base-organization';
import { useOutsourceCheckSheetStore } from '@/stores/outsource-check-sheet';
import { useProduceProdYieldStore } from '@/stores/produce-prod-yield';
import { NButton, type FormItemRule, type FormValidationError } from 'naive-ui';
import type { RowData, RowKey, TableColumns } from 'naive-ui/es/data-table/src/interface';
import { computed, onBeforeUnmount, onMounted, reactive, ref, type Reactive, type Ref } from 'vue';

const emit = defineEmits<{
  'update:show': [boolean]
  'update:reload': []
}>()

const authStore = useAuthStore()
const { dialogError, dialogWarning } = useDialogWithDefaults()
const { notifySuccess } = useNotificationWithDefaults()
const store = useOutsourceCheckSheetStore()
const initialState = {
  docDate: dayjs().toDefaultFormat(),
  compId: undefined,
  deptId: undefined,
  prodOrderId: undefined,
  barcode: undefined,
  qty: undefined,
  docStatus: '0',
  errorQty: undefined,
  defectiveQty: undefined,
  weight: undefined,
  logoutWeight: undefined,
  cylinderNum: undefined,
  stainCylinderNum: undefined,
  empId: undefined,
  weavingRatioId: undefined,
  componentsList: [],
  componentsIds: [],
  defectiveIds: [],
  defectiveList: []
} as ProduceSewingSheetRequestParams
const formInitialState = ref({
  ...initialState
})
const formRef = ref()
const defectiveDtos = ref<KeyValuePair[]>([])
const formValue: Ref<ProduceSewingSheetRequestParams> = ref({ ...formInitialState.value })

const handleConfirm = () => {
  if (scannedForm.value) {
    const toPostData = scannedData.value.map(item => ({
      ...item,
      procedureId: store.$state.storeListData.billConfig?.defaultProcedureId,
      defectiveList: item.defectiveList?.length ? item.defectiveList : defectiveDtos.value.map((subitem, index) => ({
        ...subitem,
        defectiveQty: item.defectiveList?.length ? item.defectiveList.find(sbi => sbi.qltItemId === subitem.qltItemId)?.defectiveQty : null
      })) as OutsourceCheckSheetDefective[],
      componentsList: item.componentsList?.length ? item.componentsList.map((subitem, index) => ({
        ...subitem,
        seqNumber: index + 1
      })) : []
    }))
    store.editDTO(toPostData).then((res) => {
      scannedData.value = res.map(item => ({
        ...item,
        qualityQty: (item.qty || 0) - (item.defectiveQty || 0)
      }))
      if (scannedData.value.length && scannedData.value[0]) {
        selected.value = [scannedData.value[0].sourceId]
        scannedForm.value = scannedData.value[0]
        checkedDefectiveList.value = scannedForm.value.defectiveList?.length ? scannedForm.value.defectiveList.filter(item => !!item.defectiveQty).map(item => item.qltItemId || '') : []
      }
      handleReset()
      scanBarcodeRef.value?.focus()
      notifySuccess({
        content: '提交成功',
      })
    })
  }
}
const yieldStore = useProduceProdYieldStore()
const { search: searchForYield, handleValidateReset, updateValueByKey, loadPageData, loading } = useSearchCondition(yieldStore, { beginDocDate: ONE_WEEK_AGO_START.toDefaultFormat(), endDocDate: ONE_WEEK_AGO_END.toDefaultFormat() })

const handleScan = () => {
  scanFormRef.value?.validate((errors: Array<FormValidationError>) => {
    if (!errors) {
      message.value = ''
      store.getByBarcode({ ...scanForm.value, qltStdId: store.$state.storeListData.billConfig?.qualityInspectionStdId, ...store.$state.storeListData.globalConfig }).then((res) => {
        scannedData.value = res.map((item: { defectiveDtos: KeyValuePair[]; typeAttribute: any; sizeList: any; remainingQty: any; }) => {
          if (!defectiveDtos.value.length) {
            defectiveDtos.value = item.defectiveDtos
          }
          // 扫码后设置类型属性
          scanForm.value.typeAttribute = `${item.typeAttribute}`
          return {
            ...item,
            empId: authStore.$state.user?.empId,
            empName: authStore.$state.user?.empName,
            defectiveList: item.defectiveDtos || [],
            componentsList: item.sizeList || [],
            qualityQty: item.remainingQty
          }
        })
        if (scannedData.value.length && scannedData.value[0]) {
          selected.value = [scannedData.value[0].sourceId]
          scannedForm.value = scannedData.value[0]
        }
        checkedDefectiveList.value = []
      }).catch(err => message.value = err)
    } else {
      message.value = getErrMsg(errors)
    }
  })
}
const scannedFormRef = ref()
// const scannedDataRecordLocal = ref<OutsourceCheckSheet[]>([])
const osOrderColumns: Reactive<TableColumns<OutsourceCheckSheet>> = reactive([
  createSelectionColumn({ multiple: false }),
  createSortColumn(),
  createNormalColumnWithoutEllipsis({ title: '交货条码', key: 'barcode', factor: 1.5 }),
  createNormalColumnWithoutEllipsis({ title: '生产任务单', key: 'prodOrderNo', }),
  createNormalColumnWithoutEllipsis({ title: '货号', key: 'itemCode', factor: 1.2 }),
  createNormalColumnWithoutEllipsis({ title: '货品名称', key: 'itemName', factor: 2, }),
  createNormalColumnWithoutEllipsis({ title: '颜色', key: 'colorName' }),
  createNormalColumnWithoutEllipsis({ title: '尺码', key: 'sizeName' }),
  createNormalColumnWithoutEllipsis({ title: '花型', key: 'styleName' }),
  createNormalColumnWithoutEllipsis({ title: '题字色', key: 'fontName' }),
  createNormalColumnWithoutEllipsis({ title: '杯码', key: 'cupCodeName' }),
  createNormalColumnWithoutEllipsis({ title: '染色工艺', key: 'dyeingProcessName' }),
  createNormalColumnWithoutEllipsis({ title: '染色缸号', key: 'stainCylinderNum' }),
  createNormalColumnWithoutEllipsis({ title: '发出缸号', key: 'cylinderNum' }),
  createNormalColumnWithoutEllipsis({
    title: '正品数', key: 'qualityQty', align: 'left'
  }),
  createNormalColumnWithoutEllipsis({ title: '次品数', key: 'defectiveQty' }),
  createNormalColumnWithoutEllipsis({
    title: '误差数', key: 'errorQty', align: 'left'
  }),
  createNormalColumnWithoutEllipsis({ title: 'OS', key: 'supplierName', }),
  createNormalColumnWithoutEllipsis({ title: '备注', key: 'description' }),
])
const yieldColumns: Reactive<TableColumns<RowData>> = reactive([
  createSortColumn(),
  createNormalColumnWithoutEllipsis({
    title: '属性类型', key: 'typeAttribute', conditionalRender(rowData, vNode, rowIndex) {
      if (rowData.typeAttribute) {
        return store.typeAttrMap.get(`${rowData.typeAttribute}`) ?? ''
      }
      return ''
    },
  }),
  createNormalColumnWithoutEllipsis({ title: '单据日期', key: 'docDate' }),
  createNormalColumnWithoutEllipsis({ title: '生产任务单', key: 'prodOrderNo', }),
  createNormalColumnWithoutEllipsis({ title: '货号', key: 'itemCode', factor: 1.2 }),
  createNormalColumnWithoutEllipsis({ title: '货品名称', key: 'itemName', factor: 2, }),
  createNormalColumnWithoutEllipsis({ title: '颜色', key: 'colorName' }),
  createNormalColumnWithoutEllipsis({ title: '尺码', key: 'sizeName' }),
  createNormalColumnWithoutEllipsis({ title: '花型', key: 'styleName' }),
  createNormalColumnWithoutEllipsis({ title: '题字色', key: 'fontName' }),
  createNormalColumnWithoutEllipsis({ title: '杯码', key: 'cupCodeName' }),
  createNormalColumnWithoutEllipsis({ title: '正品数', key: 'qty' }),
  createNormalColumnWithoutEllipsis({ title: '次品数', key: 'defectiveQty' }),
  createNormalColumnWithoutEllipsis({ title: '误差数', key: 'errorQty' }),
  createNormalColumnWithoutEllipsis({ title: 'OS', key: 'supplierName', }),
  createNormalColumnWithoutEllipsis({ title: '染色工艺', key: 'dyeingProcessName' }),
  createNormalColumnWithoutEllipsis({ title: '发出缸号', key: 'cylinderNum' }),
  createNormalColumnWithoutEllipsis({ title: '染色缸号', key: 'stainCylinderNum' }),
])
const selected = ref<string[]>([])

const handleReset = () => {
  formRef.value?.restoreValidation()
  formValue.value = { ...formInitialState.value }
  formValue.value.compId = authStore.$state.user?.compId
  formValue.value.compName = authStore.$state.user?.compName
  formValue.value.deptId = authStore.$state.user?.deptId
  formValue.value.deptName = authStore.$state.user?.deptName
  formValue.value.empId = authStore.$state.user?.empId
  formValue.value.empName = authStore.$state.user?.empName
  formValue.value.empCode = authStore.$state.user?.empCode
  formValue.value.procedureId = store.$state.storeListData.billConfig?.defaultProcedureId
  formValue.value.procedureName = store.$state.storeListData.billConfig?.defaultProcedureName
  scanForm.value = {
    typeAttribute: '1',
    barcode: '',
    deptId: scanForm.value.deptId ? scanForm.value.deptId : authStore.$state.user?.deptId,
    deptName: scanForm.value.deptName ? scanForm.value.deptName : authStore.$state.user?.deptName,
    compId: scanForm.value.compId ? scanForm.value.compId : authStore.$state.user?.compId,
    compName: scanForm.value.compName ? scanForm.value.compName : authStore.$state.user?.compName,
  }
  scannedForm.value = undefined
}

const message = ref('')
const scanFormRef = ref()
const scanForm = ref<RowData>({
  deptId: '',
  compId: '',
  typeAttribute: '1',
  barcode: ''
})
const scanFormRules = {
  deptId: {
    required: true,
    trigger: ['blur', 'input'],
    message: '请选择所属部门'
  },
  compId: {
    required: true,
    trigger: ['blur', 'input'],
    message: '请选择所属组织'
  },
  barcode: {
    required: true,
    trigger: ['blur', 'input'],
    message: '请输入条码'
  },
  typeAttribute: {
    required: true,
    trigger: ['blur', 'input'],
    message: '请输入类型属性'
  },
}
const scanBarcodeRef = ref()
const showNumberKeyboard = ref(false)
const currentValue = ref<number | null>()
const defectiveIndex = ref<number | null>(0)
const scannedData = ref<OutsourceCheckSheet[]>([])
const scannedForm = ref<OutsourceCheckSheetRequestParams>()
const showYieldModal = ref(false)

const handleChangeNumber = () => {
  if (scannedForm.value && currentValue.value && defectiveIndex.value !== null) {
    const qltItemId = scannedForm.value.defectiveList?.length && scannedForm.value.defectiveList[defectiveIndex.value] ? (scannedForm.value.defectiveList[defectiveIndex.value]!.qltItemId || '') : ''
    const foundIndex = checkedDefectiveList.value.findIndex(id => id === qltItemId)
    if (foundIndex === -1) {
      checkedDefectiveList.value.push(qltItemId)
    }
    if (scannedForm.value.defectiveList && defectiveIndex.value !== null) {
      scannedForm.value.defectiveList[defectiveIndex.value]!.defectiveQty = currentValue.value
    }
    showNumberKeyboard.value = false
    const defectiveQty = (scannedForm.value?.defectiveList || []).filter(item => !!item.defectiveQty).reduce((acc, item) => (acc += (item.defectiveQty || 0)), 0)
    scannedForm.value.qualityQty = (scannedForm.value?.remainingQty || 0) - defectiveQty
    scannedForm.value.defectiveQty = defectiveQty
  }
}

const rowProps = (rowData: OutsourceCheckSheet, rowIndex: number) => {
  return {
    class: `${selected.value.length && selected.value[0] === rowData.sourceId ? 'with-bg-warning' : ''} cursor-pointer`,
    onClick: () => {
      selected.value = [rowData.sourceId]
      scannedForm.value = rowData
      checkedDefectiveList.value = rowData.defectiveList.filter(item => !!item.defectiveQty).map(item => item.qltItemId || '')
      defectiveIndex.value = null
    },
  }
}

const selectedDefective = ref<string[]>([])
const rowPropsForDefectiveList = (rowData: ProduceSewingSheetComponents, rowIndex: number) => {
  return {
    class: `${selected.value.length && selected.value[0] === rowData.qltItemId ? 'with-bg-warning' : ''} cursor-pointer`,
    onClick: () => {
      selectedDefective.value = [rowData.qltItemId]
      currentValue.value = rowData.defectiveQty
      defectiveIndex.value = scannedForm.value?.defectiveList?.findIndex(item => item.qltItemId === selectedDefective.value[0]) || null
      showNumberKeyboard.value = true
    },
  }
}

const handleAfterEnter = () => {
  handleReset()
  scanBarcodeRef.value?.focus()
}

const defectiveColumns: Reactive<TableColumns<Partial<ProduceSewingSheetComponents>>> = reactive([
  // createSortColumn(),
  // createSelectionColumn({ multiple: false }),
  createNormalColumnWithoutEllipsis({ title: '疵点名称', key: 'qltItemName', }),
  createNormalColumnWithoutEllipsis({ title: '次品数', key: 'defectiveQty', }),
  createNormalColumnWithoutEllipsis({
    title: '返工类型', key: 'repaireType', conditionalRender(rowData, vNode, rowIndex) {
      return rowData.repaireType === '1' ? '织造' : rowData.repaireType === '2' ? 'OS' : '无'
    },
  }),
  createNormalColumnWithoutEllipsis({ title: '返工值', key: 'repaireValueName', sort: false, resizable: false }),
])
const sizeColumns: Reactive<TableColumns<Partial<ProduceSewingSheetComponents>>> = reactive([
  createSortColumn(),
  createNormalColumnWithoutEllipsis({
    title: '部位', key: 'cptsName', align: 'left',
  }),
  createNormalColumnWithoutEllipsis({
    title: '尺码', key: 'sizeName', align: 'left'
  }),
  // createNormalColumnWithoutEllipsis({
  //   title: t('degree'), key: 'degreeMethod', align: 'left'
  // }),
  createNormalColumnWithoutEllipsis({
    title: '公差+', key: 'toleranceAdd', align: 'left'
  }),
  createNormalColumnWithoutEllipsis({
    title: '公差-', key: 'toleranceSub', align: 'left'
  }),
  createNormalColumnWithoutEllipsis({
    title: '标准尺寸', key: 'sizeValue', align: 'left'
  }),
  createTableCellTextEditColumn({
    title: '实际尺寸', key: 'rySizeValue', align: 'left'
  }),
  createNormalColumnWithoutEllipsis({
    title: '备注', key: 'memo', align: 'left'
  })
])

// const componentsRef = ref()
// const handleConfirmComponents = () => {
//   componentsList.value = componentsRef.value?.getPostData() || componentsList.value
//   showComponentsList.value = false
// }
const checkedDefectiveList = ref<string[]>([])
const handleCheckDefective = (item: ProduceSewingSheetComponents, index: number) => {
  defectiveIndex.value = index
  currentValue.value = item.defectiveQty || 0
  if (checkedDefectiveList.value.includes(item.qltItemId) && scannedForm.value?.defectiveList && scannedForm.value?.defectiveList[index]) {
    scannedForm.value.defectiveList[index].defectiveQty = undefined
    scannedForm.value.defectiveList[index].repaireType = '0'
    scannedForm.value.defectiveList[index].repaireValue = ''
    const foundIndex = checkedDefectiveList.value.findIndex(id => id === item.qltItemId)
    if (foundIndex !== -1) {
      checkedDefectiveList.value.splice(foundIndex, 1)
    }
  } else {
    showNumberKeyboard.value = true
  }
}

const handleChangeReworkType = (v: string) => {
  if (scannedForm.value && scannedForm.value.defectiveList && defectiveIndex.value !== null && scannedForm.value.defectiveList[defectiveIndex.value]) {
    scannedForm.value.defectiveList[defectiveIndex.value]!.repaireType = v
    scannedForm.value.defectiveList[defectiveIndex.value]!.repaireValue = v === '1' ? scannedForm.value.weavingDeptId : v === '2' ? scannedForm.value.supplierId : ''
    scannedForm.value.defectiveList[defectiveIndex.value]!.repaireValueName = v === '1' ? scannedForm.value.weavingDeptName : v === '2' ? scannedForm.value.supplierName : ''
  }
}

onMounted(() => handleAfterEnter())

onBeforeUnmount(() => handleAfterLeave())

const handleAfterLeave = () => {
  handleReset()
  checkedDefectiveList.value = []
  scannedData.value = []
  emit('update:reload')
}
// 添加表格单元格编辑支持
const { tableRef } = useTableCellProvider(
  yieldColumns,
  yieldStore.$state.storeListData.records as unknown as Ref<RowData[], RowData[]>,
  computed(() => false),
  '产量查询',
)
</script>

<template>
  <NCard
    size="small"
    class="min-h-screen"
    header-class="bg-modal-header"
  >
    <template #header>
      <NH3 class="!mb-0">
        <NText type="info">分检</NText>
      </NH3>
    </template>
    <template #header-extra>
      <NButton
        quaternary
        icon-placement="right"
        @click="router.back()"
      >
        <template #icon>
          <IconBack class="rotate-180" />
        </template>
        返回
      </NButton>
    </template>
    <NDivider class="!mt-0 !mb-3" />
    <NFlex
      vertical
      class="h-full"
    >
      <NSplit
        :default-size="0.05"
        :min="0.03"
        :max="0.1"
        direction="vertical"
      >
        <template #1>
          <NSplit
            :default-size="0.8"
            :min="0.7"
            :max="0.9"
            direction="horizontal"
          >
            <template #1>
              <NScrollbar class="max-h-full">
                <Transition name="fade">
                  <NAlert
                    v-if="message"
                    type="warning"
                    class="mb-3"
                    closable
                    @close="message = ''"
                  >
                    {{ message }}
                  </NAlert>
                </Transition>
                <NForm
                  ref="scanFormRef"
                  label-placement="left"
                  inline
                  class="flex-wrap"
                  size="small"
                  :model="scanForm"
                  :rules="scanFormRules"
                >
                  <NFormItem
                    label="尺码"
                    path="barcode"
                  >
                    <NInput
                      ref="scanBarcodeRef"
                      v-model:value="scanForm.barcode"
                      placeholder="请输入交货条码"
                      @keydown.enter="handleScan"
                    />
                    <NButton
                      size="small"
                      type="info"
                      secondary
                      @click="handleScan"
                    >确定</NButton>
                  </NFormItem>
                  <NFormItem
                    label="类型属性"
                    path="typeAttribute"
                  >
                    <NRadioGroup
                      v-model:value="scanForm.typeAttribute"
                      disabled
                    >
                      <NRadio
                        v-for="item in store.typeAttrOptions.filter(item => item.value === '1' || item.value === '2')"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      />
                    </NRadioGroup>
                  </NFormItem>
                  <NFormItem
                    label="所属组织"
                    path="compId"
                  >
                    <SelectionWithStore
                      v-model:value="scanForm.compId"
                      :default-label="scanForm.compName"
                      placeholder="请选择所属组织"
                      :store="useBaseOrganizationStore()"
                      :disabled="authStore.user?.isAdmin === '3'"
                      @update:side-value="scanForm.deptId = ''"
                    />
                  </NFormItem>
                  <NFormItem
                    label="所属部门"
                    path="deptId"
                  >
                    <TreeSelectionWithStore
                      v-model:value="scanForm.deptId"
                      :default-label="scanForm.deptName"
                      :node-id="scanForm?.compId"
                      :disabled="authStore.user?.isAdmin === '3' || !scanForm?.compId"
                      :store="useBaseDepartmentStore()"
                      placeholder="请选择所属部门"
                    />
                  </NFormItem>
                  <NFormItem>
                    <NButton
                      secondary
                      size="small"
                      type="info"
                      @click="handleConfirm"
                    >
                      提交
                    </NButton>
                  </NFormItem>
                  <NFormItem label="可分检数">
                    <NTag
                      type="error"
                      class="text-lg"
                    >{{ scannedForm?.remainingQty || 0 }}</NTag>
                  </NFormItem>
                </NForm>
              </NScrollbar>
            </template>
            <template #2>
              <NFlex
                size="small"
                class="pl-4"
              >
                <NButton
                  secondary
                  size="small"
                  type="info"
                  @click="showYieldModal = true"
                >
                  <template #icon>
                    <IconSearch />
                  </template>
                  产量查询
                </NButton>
              </NFlex>
            </template>
          </NSplit>
        </template>
        <template #2>
          <NSplit
            :default-size="0.5"
            :min="0.4"
            :max="0.6"
            direction="vertical"
          >
            <template #1>
              <NSplit
                :default-size="0.8"
                :min="0.7"
                :max="0.9"
                direction="horizontal"
              >
                <template #1>
                  <NScrollbar class="max-h-full">
                    <div class="pr-4 pb-4">
                      <NForm
                        ref="scannedFormRef"
                        size="small"
                        inline
                        label-placement="left"
                        disabled
                        class="py-4 flex-wrap gap-3"
                        :show-feedback="false"
                      >
                        <NFormItem
                          label="收货单号"
                          class="min-w-40"
                        >
                          <NInput
                            :value="scannedForm?.billNo || ''"
                            size="small"
                          />
                        </NFormItem>
                        <NFormItem
                          label="生产任务单"
                          class="min-w-40"
                        >
                          <NInput
                            :value="scannedForm?.prodOrderNo || ''"
                            size="small"
                          />
                        </NFormItem>
                        <NFormItem
                          label="货号"
                          class="min-w-40"
                        >
                          <NInput :value="scannedForm?.itemCode || ''" />
                        </NFormItem>
                        <NFormItem
                          label="货品名称"
                          class="min-w-40"
                        >
                          <NInput :value="scannedForm?.itemName || ''" />
                        </NFormItem>
                        <NFormItem
                          label="颜色"
                          class="min-w-32"
                        >
                          <NInput :value="scannedForm?.colorName || ''" />
                        </NFormItem>
                        <NFormItem
                          label="尺码"
                          class="min-w-32"
                        >
                          <NInput :value="scannedForm?.sizeName || ''" />
                        </NFormItem>
                        <NFormItem
                          label="正品数"
                          class="min-w-32"
                        >
                          <NInputNumber
                            readonly
                            :disabled="!scannedForm"
                            :value="scannedForm?.qualityQty || 0"
                            :show-button="false"
                          />
                        </NFormItem>
                        <NFormItem
                          label="次品数"
                          class="min-w-32"
                        >
                          <NInputNumber :value="scannedForm?.defectiveQty || 0" />
                        </NFormItem>
                        <NFormItem
                          label="误差数"
                          class="min-w-32"
                        >
                          <NInputNumber
                            clearable
                            :disabled="!scannedForm"
                            :value="scannedForm?.errorQty || 0"
                            :show-button="false"
                            @update:value="(v: number | undefined) => {
                              if (scannedForm) {
                                scannedForm.errorQty = v
                              }
                            }"
                          />
                        </NFormItem>
                        <NFormItem
                          label="检验人员"
                          class="min-w-32"
                        >
                          <NInput :value="scannedForm?.empName || ''" />
                        </NFormItem>
                      </NForm>
                      <NDataTable
                        v-model:checked-row-keys="selected"
                        striped
                        :scrollbar-props="{
                          trigger: 'none'
                        }"
                        :single-line="false"
                        :scroll-x="calculateTableWidth(osOrderColumns)"
                        :max-height="300"
                        :row-props="rowProps"
                        :row-key="(rowData: OutsourceInBound) => rowData.sourceId"
                        :columns="osOrderColumns"
                        :data="scannedData || []"
                      />
                    </div>
                  </NScrollbar>
                </template>
                <template #2>
                  <div class="pl-4 py-4">
                    <NDataTable
                      striped
                      :scrollbar-props="{
                        trigger: 'none'
                      }"
                      :max-height="400"
                      :single-line="false"
                      :row-props="rowPropsForDefectiveList"
                      :scroll-x="calculateTableWidth(defectiveColumns)"
                      :row-key="(rowData: ProduceSewingSheetComponents) => rowData['seqNumber']"
                      :columns="defectiveColumns"
                      :data="scannedForm?.defectiveList?.filter(item => !!item.defectiveQty) || []"
                    />
                  </div>
                </template>
              </NSplit>
            </template>
            <template #2>
              <NTabs
                type="line"
                animated
              >
                <NTabPane
                  name="defective"
                  display-directive="show"
                  tab="疵点表"
                >
                  <NScrollbar class="max-h-full">
                    <NFlex size="small">
                      <div
                        v-for="(item, index) in scannedForm?.defectiveList"
                        :key="item.qltItemId"
                        class="w-36 h-16"
                      >
                        <NButton
                          class="text-left flex-grow w-full h-full"
                          size="large"
                          secondary
                          :type="item.qltItemId && checkedDefectiveList.includes(item.qltItemId) ? 'warning' : 'info'"
                          @click="handleCheckDefective(item, index)"
                        >
                          <NFlex align="start">
                            <div class="font-bold w-[14px]">
                              <NCheckbox
                                v-show="item.qltItemId && checkedDefectiveList.includes(item.qltItemId)"
                                class="absolute"
                                size="small"
                                checked
                              />
                            </div>
                            <NFlex vertical>
                              <div class="font-bold">{{ item.qltItemCode }}</div>
                              <div class="text-xs">{{ item.qltItemName }}</div>
                            </NFlex>
                          </NFlex>
                        </NButton>
                      </div>
                    </NFlex>
                  </NScrollbar>
                </NTabPane>
                <NTabPane
                  name="size"
                  display-directive="show"
                  tab="尺寸表"
                >
                  <NDataTable
                    striped
                    :scrollbar-props="{
                      trigger: 'none'
                    }"
                    :max-height="400"
                    :single-line="false"
                    :scroll-x="calculateTableWidth(sizeColumns)"
                    :row-key="(rowData: ProduceSewingSheetComponents) => rowData['seqNumber']"
                    :columns="sizeColumns"
                    :data="scannedForm?.componentsList"
                  />
                </NTabPane>
              </NTabs>
            </template>
          </NSplit>
        </template>
      </NSplit>
      <NumberKeyboard
        v-model:show="showNumberKeyboard"
        v-model:value="currentValue"
        :extra="!!scannedForm?.weavingDeptId || !!scannedForm?.supplierId"
        :modal-class="scannedForm?.weavingDeptId || scannedForm?.supplierId ? 'max-w-lg' : ''"
        title="次品数量和返工判定"
        @update:value="handleChangeNumber"
      >
        <template #extra>
          <NFlex
            v-if="scannedForm?.weavingDeptId || scannedForm?.supplierId"
            vertical
          >
            <NButton
              v-if="scannedForm?.weavingDeptId"
              class="w-52 h-20 flex-grow"
              :round="false"
              secondary
              type="info"
              @click="handleChangeReworkType('1')"
            >
              <NCheckbox
                :checked="defectiveIndex !== null && scannedForm?.defectiveList && scannedForm?.defectiveList[defectiveIndex] && scannedForm?.defectiveList[defectiveIndex]!.repaireType === '1'"
                class="mr-3"
              />
              {{ scannedForm?.weavingDeptName || '' }}
            </NButton>
            <NButton
              v-if="scannedForm?.supplierId"
              class="w-52 h-20 flex-grow"
              :round="false"
              secondary
              type="warning"
              @click="handleChangeReworkType('2')"
            >
              <NCheckbox
                :checked="defectiveIndex !== null && scannedForm?.defectiveList && scannedForm?.defectiveList[defectiveIndex]!.repaireType === '2'"
                class="mr-3"
              />
              {{ scannedForm?.supplierName || '' }}
            </NButton>
          </NFlex>
        </template>
      </NumberKeyboard>
      <CustomModal
        v-model:show="showYieldModal"
        title="产量查询"
        @after-enter="() => {
          searchForYield.barcode = scanForm.barcode
          loadPageData()
        }"
      >
        <div class="-my-4">
          <SearchConditionSorted
            dense
            :options="{
              date: [{ label: '单据日期', beginName: 'beginDocDate', endName: 'endDocDate', beginValue: searchForYield.beginDocDate, endValue: searchForYield.endDocDate }],
            }"
            @update:confirm="loadPageData"
            @update:reset="handleValidateReset"
            @update:value="updateValueByKey"
          />
        </div>
        <NDataTable
          ref="tableRef"
          striped
          :scrollbar-props="{
            trigger: 'none'
          }"
          :single-line="false"
          :scroll-x="calculateTableWidth(yieldColumns)"
          :max-height="500"
          :row-key="(rowData: ProduceYield) => rowData.id"
          :columns="yieldColumns"
          :data="yieldStore.$state.storeListData.records"
        />
      </CustomModal>
    </NFlex>
  </NCard>
</template>
