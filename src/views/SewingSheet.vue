<script setup lang="ts">
import TabProduceSewingSheetComponents from '@/components/TabProduceSewingSheetComponents.vue';
import { useDialogWithDefaults, useNotificationWithDefaults } from '@/lib/composable';
import dayjs from '@/plugins/dayjs';
import { useAuthStore } from '@/stores/app-auth';
import { useProduceSewingSheetStore } from '@/stores/produce-sewing-sheet';
import { NScrollbar, type FormItemRule, type FormValidationError } from 'naive-ui';
import { computed, nextTick, onMounted, ref, type Ref } from 'vue';
import { useRouter } from 'vue-router';

const emit = defineEmits<{
  'update:show': [boolean]
  'update:reload': []
}>()

// const tableHeight = ref(400)

// const handleContentHeightChange = (height: number, isMaximized: boolean) => {
//   if (!isMaximized) {
//     return (tableHeight.value = 400)
//   }
//   // 减去表单区域高度、上下边距和按钮区域高度
//   const formHeight = formRef.value?.clientHeight || 0
//   const marginAndPadding = 164 // 上下边距和按钮区域的大致高度
//   tableHeight.value = height - formHeight - marginAndPadding
// }
const authStore = useAuthStore()
const { dialogError } = useDialogWithDefaults()
const { notifySuccess, notifyError } = useNotificationWithDefaults()
const store = useProduceSewingSheetStore()
// const tabComponentsList = ref()
// const tabDefectiveList = ref()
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
const formValue: Ref<ProduceSewingSheetRequestParams> = ref({ ...formInitialState.value })
const rules = computed(() => ({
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
  // deptId: {
  //   required: true,
  //   trigger: ['blur', 'input'],
  //   message: t('pleaseSelect', { msg: t('billMake') + t('department') })
  // },
  // osTypeId: {
  //   required: true,
  //   trigger: ['blur', 'input'],
  //   message: t('pleaseSelect', { msg: 'OS' + t('type') })
  // },
  // itemTypeId: {
  //   required: true,
  //   trigger: ['blur', 'input'],
  //   message: t('pleaseSelect', { msg: t('product') + t('type') })
  // },
  // whCodeId: {
  //   required: true,
  //   trigger: ['blur', 'input'],
  //   message: t('pleaseSelect', { msg: t('billMake') + t('warehouse') })
  // },
  // supplierId: {
  //   required: true,
  //   trigger: ['blur', 'input'],
  //   message: t('pleaseSelect', { msg: 'OS' })
  // },
  docDate: {
    required: true,
    trigger: ['blur', 'input'],
    validator: (rule: FormItemRule, value: string) => {
      if (!value) {
        return new Error('请选择下单日期')
      }
    }
  },
  // processTableId: {
  //   required: formValue.value.genCardFlag === '1',
  //   trigger: ['blur', 'input'],
  //   message: t('pleaseSelect', { msg: t('produce') + t('process') + t('flow') })
  // }
}))

// const hasDtls = computed(() => (formValue.value.componentsList && !!formValue.value.componentsList.length) || (formValue.value.defectiveList && !!formValue.value.defectiveList.length))
const isDisabled = computed(() => (`${formValue.value.docStatus}` !== '0'))

// const loadDetail = () => {
//   if (props.id || formValue.value.id) {
//     store.getDTO({ id: props.id || formValue.value.id }).then((data) => {
//       formInitialState.value = data as ProduceSewingSheetRequestParams
//       // 单据状态不为0且非复制操作不能编辑，或者非打样申请(即前后道或染色打样)不能编辑
//       handleReset()
//       if (activeBill) {
//         activeBill.value = data
//       }
//     })
//   } else {
//     formInitialState.value = initialState
//     handleReset()
//   }
// }

// const checkUnique = (array: Partial<OutsourceInBoundDtl>[], includeSize?: boolean): boolean => {
//   const set = new Set<string>()
//   for (let i = 0; i < array.length; i++) {
//     const item = array[i];
//     if (item.procedureId) {
//       const key = `${item.procedureId}`
//       if (set.has(key)) {
//         return true
//       } else {
//         set.add(key)
//       }
//     }
//   }
//   return false
// }

// watch(() => props.id, (value: string | undefined, oldValue: string | undefined) => {
//   if (!value) {
//     handleReset()
//   } else if (value !== oldValue) {
//     loadDetail()
//   }
// })

onMounted(() => {
  handleReset()
})

const handleConfirm = () => {
  if (!scanBarcode.value) {
    notifyError({
      content: '请输入条码'
    })
    showScanModal.value = true
    return
  }
  const toPostData = {
    ...formValue.value,
    defectiveList: areaBData.value.filter(item => !!item.defectiveQty).map((item, index) => ({
      ...item,
      id: '',
      decideType: '2',
      seqNumber: index + 1,
      qltStdId: item.masId,
    })),
    componentsList: componentsList.value,
    reworkList: areaAData.value.map(item => ({
      ...item,
      reProcedureId: item.procedureId,
      id: ''
    }))
  }
  if (formValue.value.id) {
    store.editDTO(toPostData).then((res) => {
      formValue.value = res
      notifySuccess({
        content: '编辑成功',
      })
      emit('update:show', false)
      emit('update:reload')
    })
  } else {
    store.createDTO(toPostData).then((res) => {
      formValue.value = res
      notifySuccess({
        content: '添加成功',
      })
      emit('update:show', false)
      emit('update:reload')
    })
  }
}

const areaBData = ref<ProduceQualityInspectionDtl[]>([])
const areaAData = ref<ProduceProcessFlowDtl[]>([])
const componentsList = ref<ProduceSewingSheetComponents[]>([])
const handleScan = () => {
  if (scanBarcode.value) {
    store.getByBarcode({ barcode: scanBarcode.value, compId: authStore.user?.compId, qltStdId: store.$state.storeListData.billConfig?.qualityInspectionStdId }).then((res) => {
      if (res.fdata && res.fdata.length) {
        formValue.value = {
          ...formValue.value,
          ...res.fdata[0],
          id: '',
          // compId: authStore.$state.user?.compId,
          // compName: authStore.$state.user?.compName,
          // deptId: authStore.$state.user?.deptId,
          // deptName: authStore.$state.user?.deptName,
          // empId: authStore.$state.user?.empId,
          // empName: authStore.$state.user?.empName,
          // empCode: authStore.$state.user?.empCode,
        }
      }
      areaBData.value = res.bdata || []
      areaAData.value = res.adata || []
      componentsList.value = res.sizeList
      showScanModal.value = false
    })
  }
}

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
}

const showScanModal = ref(false)
const scanBarcode = ref('')
const scanBarcodeRef = ref()
const showNumberKeyboard = ref(false)
const showComponentsList = ref(false)
const currentValue = ref<number | null>()
const isCurrentA = ref(false)
const bIndex = ref<number | null>(null)
const aIndex = ref<number | null>(null)
const reworkNum = computed(() => areaAData.value.reduce((acc, item) => (acc += (item.qty || 0)), 0))
const defectiveNum = computed(() => areaBData.value.reduce((acc, item) => (acc += (item.defectiveQty || 0)), 0))

const handleChangeNumber = () => {
  if (isCurrentA.value) {
    areaAData.value[aIndex.value!]!.qty = currentValue.value
  } else {
    areaBData.value[bIndex.value!]!.defectiveQty = currentValue.value
  }
}

const handleAfterEnter = () => {
  if (!store.$state.storeListData.records.length) {
    store.loadDataList({
      page: 1, pageSize: 10, menuId: "19589442016960"
    })
  }
  nextTick(() => {
    showScanModal.value = true
  })
}

const componentsRef = ref()
const handleConfirmComponents = () => {
  componentsList.value = componentsRef.value?.getPostData() || componentsList.value
  showComponentsList.value = false
}

const router = useRouter()
onMounted(() => handleAfterEnter())

// onBeforeUnmount(() => handleAfterLeave())
</script>

<template>
  <NCard
    size="small"
    class="min-h-screen"
    header-class="bg-modal-header"
    content-class="flex flex-col"
  >
    <template #header>
      <NH3 class="!mb-0">
        <NText type="warning">尾检</NText>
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
    <NSplit
      :default-size="0.85"
      :min="0.75"
      :max="0.9"
      direction="horizontal"
      class="grow"
    >
      <template #1>
        <NSplit
          :default-size="0.18"
          :min="0.1"
          :max="0.5"
          direction="vertical"
        >
          <template #1>
            <NScrollbar>
              <NForm
                ref="formRef"
                label-placement="left"
                inline
                size="small"
                class="flex-wrap"
                :model="formValue"
                :rules="rules"
              >
                <NFormItem label="员工编码">
                  <NInput
                    :value="formValue.empCode"
                    readonly
                  />
                </NFormItem>
                <NFormItem label="员工姓名">
                  <NInput
                    :value="formValue.empName"
                    readonly
                  />
                </NFormItem>
                <NFormItem label="所属组织">
                  <NInput
                    :value="formValue.compName"
                    readonly
                  />
                </NFormItem>
                <NFormItem label="所属部门">
                  <NInput
                    :value="formValue.deptName"
                    readonly
                  />
                </NFormItem>
                <NFormItem
                  path="docDate"
                  label="单据日期"
                >
                  <NDatePicker
                    v-model:formatted-value="formValue.docDate"
                    value-format="yyyy-MM-dd"
                    clearable
                    placeholder="请选择下单日期"
                    :disabled="isDisabled"
                  />
                </NFormItem>
                <NFormItem
                  label="货号"
                  path="itemCode"
                >
                  <NInput
                    disabled
                    :value="formValue.itemCode"
                  />
                </NFormItem>
                <NFormItem
                  label="货品名称"
                  path="itemId"
                >
                  <NInput
                    disabled
                    :value="formValue.itemName"
                  />
                </NFormItem>
                <NFormItem
                  label="部件"
                  path="partsId"
                >
                  <NInput
                    disabled
                    :value="formValue.partsName"
                  />
                </NFormItem>
                <NFormItem
                  label="颜色"
                  path="colorId"
                >
                  <NInput
                    disabled
                    :value="formValue.colorName"
                  />
                </NFormItem>
                <NFormItem
                  label="尺码"
                  path="sizeId"
                >
                  <NInput
                    disabled
                    :value="formValue.sizeName"
                  />
                </NFormItem>
                <NFormItem
                  label="花型"
                  path="styleId"
                >
                  <NInput
                    disabled
                    :value="formValue.styleName"
                  />
                </NFormItem>
                <NFormItem
                  label="题字色"
                  path="fontId"
                >
                  <NInput
                    disabled
                    :value="formValue.fontName"
                  />
                </NFormItem>
                <NFormItem
                  label="杯码"
                  path="cupCodeId"
                >
                  <NInput
                    disabled
                    :value="formValue.cupCodeName"
                  />
                </NFormItem>
              </NForm>
            </NScrollbar>
          </template>
          <template #2>
            <NSplit
              :default-size="0.2"
              :min="0.1"
              :max="0.3"
              direction="horizontal"
            >
              <template #1>
                <NGrid
                  :x-gap="2"
                  :y-gap="2"
                  cols="24"
                  item-responsive
                  responsive="screen"
                  class="pr-4 py-4"
                >
                  <NGridItem
                    v-for="(item, index) in areaAData"
                    :key="item.id"
                    span="24 l:12 2xl:8"
                  >
                    <NButton
                      class="w-full h-20 text-left"
                      size="large"
                      :secondary="!item.qty"
                      :type="item.qty ? 'warning' : 'info'"
                      @click="() => {
                        aIndex = index
                        isCurrentA = true
                        showNumberKeyboard = true
                        currentValue = item.qty || undefined
                      }"
                    >
                      <NFlex align="start">
                        <div
                          v-if="item.qty"
                          class="font-bold"
                        >{{ item.qty }}</div>
                        <NFlex vertical>
                          <div class="font-bold">{{ item.procedureName }}</div>
                          <div class="text-xs">{{ item.empName }}</div>
                        </NFlex>
                      </NFlex>
                    </NButton>
                  </NGridItem>
                </NGrid>
              </template>
              <template #2>
                <NGrid
                  :x-gap="2"
                  :y-gap="2"
                  item-responsive
                  responsive="screen"
                  class="p-4"
                >
                  <NGridItem
                    v-for="(item, index) in areaBData"
                    :key="item.seqNumber"
                    span="8 m:6 l:4 2xl:3"
                  >
                    <NButton
                      class="w-full h-20"
                      size="large"
                      :secondary="!item.defectiveQty"
                      :type="item.defectiveQty ? 'warning' : 'info'"
                      @click="() => {
                        bIndex = index
                        isCurrentA = false
                        showNumberKeyboard = true
                        currentValue = item.defectiveQty || undefined
                      }"
                    >
                      <NFlex>
                        <div
                          v-if="item.defectiveQty"
                          class="font-bold"
                        >{{ item.defectiveQty }}</div>
                        <div>{{ item.qltItemName }}</div>
                      </NFlex>
                    </NButton>
                  </NGridItem>
                </NGrid>
              </template>
            </NSplit>
          </template>
        </NSplit>
      </template>
      <template #2>
        <NFlex
          class="h-full pl-3"
          vertical
        >
          <div class="mb-auto">
            <NH6 prefix="bar">
              <NText type="primary">质检</NText>
            </NH6>
            <NForm
              :modal="formValue"
              :show-feedback="false"
              label-placement="left"
            >
              <NFormItem label="质检数">
                <NText
                  type="warning"
                  class="ml-auto font-bold"
                >{{ formValue.qty }}</NText>
              </NFormItem>
              <NDivider class="!my-2" />
              <NFormItem label="返工数">
                <NText
                  type="warning"
                  class="ml-auto font-bold"
                >{{ reworkNum || '' }}</NText>
              </NFormItem>
              <NDivider class="!my-2" />
              <NFormItem label="次品数">
                <NText
                  type="warning"
                  class="ml-auto font-bold"
                >{{ defectiveNum || '' }}</NText>
              </NFormItem>
              <NDivider class="!mt-2 !mb-4" />
              <NFormItem
                label="备注"
                label-placement="top"
              >
                <NInput
                  v-model:value="formValue.remark"
                  placeholder="请输入备注"
                  type="textarea"
                  :autosize="{
                    minRows: 4,
                  }"
                />
              </NFormItem>
            </NForm>
          </div>
          <NFlex vertical>
            <NButton
              secondary
              type="info"
              :disabled="isDisabled"
              @click="handleConfirm"
            >提交</NButton>
            <NButton
              secondary
              type="info"
              @click="showComponentsList = true"
            >登记实际尺寸</NButton>
            <NFlex>
              <NButton
                type="info"
                secondary
                class="grow"
                :disabled="isDisabled"
              >重置</NButton>
              <NButton
                type="info"
                secondary
                class="grow"
                :disabled="isDisabled || !!formValue.id"
                @click="() => {
                  showScanModal = true
                }"
              >扫描</NButton>
            </NFlex>
            <!-- <NButton
              secondary
              type="error"
              @click="emit('update:show', false)"
            >退出</NButton> -->
          </NFlex>
        </NFlex>
      </template>
    </NSplit>
    <CustomModal
      v-model:show="showScanModal"
      title="扫码"
      modal-class="max-w-sm"
      class="z-[9999]"
      @after-enter="scanBarcodeRef?.focus()"
    >
      <NInput
        ref="scanBarcodeRef"
        v-model:value="scanBarcode"
        placeholder="请输入条码"
        @keydown.enter="handleScan"
      />
      <template #action>
        <NButton
          size="small"
          type="info"
          secondary
          :disabled="!scanBarcode"
          @click="handleScan"
        >确认</NButton>
      </template>
    </CustomModal>
    <NumberKeyboard
      v-model:show="showNumberKeyboard"
      v-model:value="currentValue"
      @update:value="handleChangeNumber"
    />
    <CustomModal
      v-model:show="showComponentsList"
      title="部位尺码表"
    >
      <template #action>
        <NButton
          size="small"
          secondary
          type="info"
          @click="handleConfirmComponents"
        >
          确认
        </NButton>
      </template>
      <TabProduceSewingSheetComponents
        ref="componentsRef"
        :data="componentsList"
      />
    </CustomModal>
  </NCard>
</template>
