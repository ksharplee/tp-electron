<script setup lang="ts">
import { NInputNumber, type FormItemRule, type FormValidationError } from 'naive-ui';
import type { TableColumn } from 'naive-ui/es/data-table/src/interface';
// import { useTableFilter } from '@/components/TableFilter/composables/useTableFilter';
import { computed, inject, nextTick, onBeforeUnmount, onMounted, reactive, ref, type Reactive } from 'vue';
import { createNormalColumnWithoutEllipsis, createSortColumn } from '@/lib/tableColumnCreator';
import { useDialogWithDefaults, useNotificationWithDefaults } from '@/lib/composable';
import { calculateTableWidth, getErrMsg } from '@/lib/functions';
import { useProduceWhiteBilletInspectionStore } from '@/stores/produce-white-billet-inspection';
import { useAuthStore } from '@/stores/app-auth';
import { useBaseOrganizationStore } from '@/stores/base-organization';
import { useBaseDepartmentStore } from '@/stores/base-department';
import { useRouter } from 'vue-router';

const authStore = useAuthStore()

const emit = defineEmits<{
  'update:show': [boolean]
  // 'update:confirm': [PurchaseMaterialPlanDtl[]]
  'update:submitted': []
}>()

const store = useProduceWhiteBilletInspectionStore()
const scanning = ref(false)
const handleGetByBarcode = (e: MouseEvent | KeyboardEvent) => {
  e.preventDefault()
  formRef.value?.validate((errors: Array<FormValidationError>) => {
    if (!errors) {
      scanning.value = true
      store.getByBarcode({
        weavingBarcode: formValue.value.weavingBarcode?.trim(),
        // qltStdId: store.$state.storeListData.billConfig?.qualityInspectionStdId
      }).then((res: string | any[]) => {
        if (res.length) {
          const item = res[0]
          formSubmitValue.value = {
            ...item,
            weavingQty: item.canBeInspectedQty,
            weavingYieldId: item.id,
            id: '',
            qty: item.canBeInspectedQty,
            // 始终使用登录操作员的信息
            compId: authStore.$state.user?.compId,
            compName: authStore.$state.user?.compName,
            deptId: authStore.$state.user?.deptId,
            deptName: authStore.$state.user?.deptName,
            empId: authStore.$state.user?.empId,
            empName: authStore.$state.user?.empName,
            createBy: authStore.$state.user?.empId,
            createByName: authStore.$state.user?.empName,
            // 添加质检员ID
            qltEmpId: authStore.$state.user?.empId
          }
          // 使用nextTick确保DOM更新后再聚焦
          nextTick(() => {
            qtyInputRef.value?.focus()
            // 如果有值，则全选
            qtyInputRef.value?.select()
          })
        } else {
          dialogError({
            content: '扫码失败'
          })
        }
      }).finally(() => {
        scanning.value = false
      })
    } else {
      dialogError({
        title: '验证失败',
        content: getErrMsg(errors)
      })
    }
  })
}
const scannedData = ref<Partial<ProduceWhiteBilletInspection>[]>([])

const handleQualityInspectionNumberChange = (changedItem?: ProduceQualityInspectionDtl) => {
  const items: ProduceQualityInspectionDtl[] = formSubmitValue.value.qltStdDtos || []

  // 计算当前所有项目的次品总数
  const totalDefectiveQty = items.reduce((acc, item) => {
    return acc + (item.secondQty || 0)
  }, 0)

  // 计算次品数的最大值
  const maxDefectiveQty = (formSubmitValue.value.canBeInspectedQty || 0) - (formSubmitValue.value.errorQty || 0)

  // 更新总次品数
  formSubmitValue.value.secondQty = totalDefectiveQty

  // 如果总次品数超过最大值且我们知道是哪个项目被修改了
  if (totalDefectiveQty > maxDefectiveQty && changedItem) {
    // 只调整当前修改的项目
    const otherItemsTotal = items.reduce((acc, item) => {
      return item === changedItem ? acc : acc + (item.secondQty || 0)
    }, 0)

    // 计算当前项可用的最大值
    const maxForCurrentItem = Math.max(0, maxDefectiveQty - otherItemsTotal)

    // 只调整当前项，不影响其他项
    changedItem.secondQty = maxForCurrentItem

    // 重新计算总次品数
    formSubmitValue.value.secondQty = items.reduce((acc, item) => {
      return acc + (item.secondQty || 0)
    }, 0)
  }
}

// 添加处理误差数变化的方法
const handleErrorQtyChange = (value: number | null) => {
  if (value !== null && value < 0) {
    formSubmitValue.value.errorQty = 0
    return
  }

  const maxErrorQty = (formSubmitValue.value.canBeInspectedQty || 0) - (formSubmitValue.value.secondQty || 0)
  if (value !== null && value > maxErrorQty) {
    formSubmitValue.value.errorQty = maxErrorQty
  }

  // 重新计算次品数
  handleQualityInspectionNumberChange()
}

// 添加一个新方法处理单个质检项目的变化
const handleDefectiveQtyChange = (item: ProduceQualityInspectionDtl, value: number | null) => {
  if (value !== null && value < 0) {
    item.secondQty = 0
  } else {
    // 获取其他项目已使用的总数
    const otherItemsTotal = formSubmitValue.value.qltStdDtos.reduce((acc: any, currentItem: ProduceQualityInspectionDtl) => {
      return currentItem === item ? acc : acc + (currentItem.secondQty || 0)
    }, 0)

    // 计算当前项可用的最大值
    const maxAvailable = (formSubmitValue.value.canBeInspectedQty || 0) -
      (formSubmitValue.value.errorQty || 0) -
      otherItemsTotal

    // 限制输入值不超过最大可用值
    item.secondQty = Math.min(value !== null ? value : 0, maxAvailable)
  }

  // 调用总计算函数，传入当前修改的项目
  handleQualityInspectionNumberChange(item)
}

const formValue = ref<{
  compId?: string
  deptId?: string
  compName?: string
  deptName?: string
  weavingBarcode?: string
  empId?: string
  secondTranQty?: number
  empName?: string
  [property: string]: StringOrNumber | undefined
}>({})
const formSubmitRef = ref()
const formRef = ref()
const qtyInputRef = ref()
const { notifySuccess } = useNotificationWithDefaults()
const { dialogError } = useDialogWithDefaults()
const formSubmitValue = ref<Partial<ProduceWhiteBilletInspection>>({
  qty: null,
  secondQty: null,
})

// 计算正品数的最大值
const maxQty = computed(() => {
  const canBeInspectedQty = formSubmitValue.value.canBeInspectedQty || 0
  const defectiveQty = formSubmitValue.value.secondQty || 0
  const errorQty = formSubmitValue.value.errorQty || 0
  return Math.max(0, canBeInspectedQty - defectiveQty - errorQty)
})

// 计算正品数
// const calculatedQty = computed(() => {
//   const canBeInspectedQty = formSubmitValue.value.canBeInspectedQty || 0
//   const defectiveQty = formSubmitValue.value.secondQty || 0
//   const errorQty = formSubmitValue.value.errorQty || 0
//   return Math.max(0, canBeInspectedQty - defectiveQty - errorQty)
// })

// // 监听正品数的变化
// watch(calculatedQty, (newValue) => {
//   formSubmitValue.value.qty = newValue
// })

// 处理正品数变化
const handleQtyChange = (value: number | null) => {
  if (value !== null && value < 0) {
    formSubmitValue.value.qty = 0
    return
  }

  if (value !== null && value > maxQty.value) {
    formSubmitValue.value.qty = maxQty.value
  }
}

const rules = {
  weavingBarcode: {
    required: true,
    trigger: ['blur', 'input'],
    message: '请输入条码',
  },
}
const submitRules = {
  qty: {
    required: true,
    trigger: ['blur', 'input'],
    type: 'number' as RuleType,
    validator: (rule: FormItemRule, value: number) => {
      if (value === 0) {
        return new Error('正品数不能为0')
      }
      if (!value) {
        return new Error('请输入正品数')
      }
    }
  },
  compId: {
    required: true,
    trigger: ['blur', 'input'],
    message: '请选择所属组织',
  },
  deptId: {
    required: true,
    trigger: ['blur', 'input'],
    message: '请选择所属部门',
  },
  empId: {
    required: true,
    trigger: ['blur', 'input'],
    message: '请选择员工',
  }
}
const firstInputRef = ref()

// 表格列定义
const barcodeColumns: Reactive<TableColumn<ProduceWhiteBilletInspection>[]> = reactive([
  createSortColumn(),
  createNormalColumnWithoutEllipsis({ title: '正品数', key: 'qty' }),
  createNormalColumnWithoutEllipsis({ title: '二等品', key: 'secondQty', }),
  createNormalColumnWithoutEllipsis({ title: '误差数', key: 'errorQty', }),
  createNormalColumnWithoutEllipsis({ title: '机台', key: 'mcName', }),
  createNormalColumnWithoutEllipsis({ title: '打样申请单号', key: 'prodOrderNo', }),
  createNormalColumnWithoutEllipsis({ title: '员工姓名', key: 'empName' }),
  createNormalColumnWithoutEllipsis({ title: '打样货号', key: 'itemCode', }),
  createNormalColumnWithoutEllipsis({ title: '货品名称', key: 'itemName', factor: 2, }),
  createNormalColumnWithoutEllipsis({ title: '部件', key: 'partsName' }),
  createNormalColumnWithoutEllipsis({ title: '颜色', key: 'colorName' }),
  createNormalColumnWithoutEllipsis({ title: '花型', key: 'styleName' }),
  createNormalColumnWithoutEllipsis({ title: '题字色', key: 'fontName' }),
  createNormalColumnWithoutEllipsis({ title: '尺码', key: 'sizeName' }),
  createNormalColumnWithoutEllipsis({ title: '织造配比', key: 'weavingRatioName' }),
  createNormalColumnWithoutEllipsis({ title: '下机克重', key: 'logoutWeight', factor: 0.75 }),
  createNormalColumnWithoutEllipsis({ title: '下机时间', key: 'logoutTime', factor: 0.75 }),
  createNormalColumnWithoutEllipsis({ title: '下机腰宽', key: 'logoutWidth' }),
  createNormalColumnWithoutEllipsis({ title: '染色备注', key: 'dyeMemo' }),
])


const submitting = ref(false)
const handleSubmit = (e: MouseEvent) => {
  e.preventDefault()
  formSubmitRef.value?.validate((errors: Array<FormValidationError>) => {
    if (!errors) {
      if (!store.$state.storeListData.billConfig?.qualityInspectionStdId) {
        dialogError({
          content: '请在下方表格配置里设置默认质检标准'
        })
        return
      }
      submitting.value = true
      const toPostData = {
        ...formValue.value,
        ...formSubmitValue.value,
        deptId: formSubmitValue.value.deptId,
        docDate: undefined,
        // 确保质检员ID被包含在提交数据中
        qltEmpId: formSubmitValue.value.qltEmpId || authStore.$state.user?.empId
      }
      store.createDTO(toPostData).then(() => {
        notifySuccess({
          content: '台检成功'
        })
        scannedData.value.push({ ...formSubmitValue.value })

        // 重置表单但保留登录操作员信息
        handleResetForm()

        // 聚焦到扫描框
        firstInputRef.value?.focus()

        emit('update:submitted')
      }).finally(() => {
        submitting.value = false
      })
    } else {
      dialogError({
        title: '验证失败',
        content: getErrMsg(errors)
      })
    }
  })
}

const handleResetForm = () => {
  formSubmitValue.value = {
    qty: null,
    secondQty: null,
    // 使用登录操作员的信息
    compId: authStore.$state.user?.compId,
    compName: authStore.$state.user?.compName,
    deptId: authStore.$state.user?.deptId,
    deptName: authStore.$state.user?.deptName,
    empId: authStore.$state.user?.empId,
    empName: authStore.$state.user?.empName,
    createBy: authStore.$state.user?.empId,
    createByName: authStore.$state.user?.empName,

  }
  formValue.value = {
    weavingBarcode: '',
    // 保留质检员ID
    qltEmpId: authStore.$state.user?.empId,
    qltEmpName: authStore.$state.user?.empName
  }
}

const handleAfterEnter = () => {
  formSubmitValue.value.compId = authStore.$state.user?.compId
  formSubmitValue.value.compName = authStore.$state.user?.compName
  formSubmitValue.value.deptId = authStore.$state.user?.deptId
  formSubmitValue.value.deptName = authStore.$state.user?.deptName
  formSubmitValue.value.empId = authStore.$state.user?.empId
  formSubmitValue.value.empName = authStore.$state.user?.empName
  formSubmitValue.value.createBy = authStore.$state.user?.empId
  formSubmitValue.value.createByName = authStore.$state.user?.empName
  // 设置质检员ID为当前登录用户
  formValue.value.qltEmpId = authStore.$state.user?.empId
  formValue.value.qltEmpName = authStore.$state.user?.empName
  firstInputRef.value?.focus()
}

const handleAfterLeave = () => {
  scannedData.value = []
  formValue.value = {}
  handleResetForm()
}

const router = useRouter()

onMounted(() => handleAfterEnter())

onBeforeUnmount(() => handleAfterLeave())

</script>

<template>
  <NCard
    size="small"
    class="min-h-screen"
    header-class="bg-modal-header"
  >
    <template #header>
      <NH3 class="!mb-0">
        <NText type="primary">台检</NText>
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
    <NForm
      ref="formRef"
      class="pt-4"
      size="small"
      label-placement="left"
      :model="formValue"
      :rules="rules"
    >
      <NGrid
        :cols="24"
        :x-gap="20"
        responsive="screen"
        item-responsive
      >
        <NFormItemGi
          span="6"
          label="织造扫码"
          path="weavingBarcode"
        >
          <NInput
            v-model:value="formValue.weavingBarcode"
            clearable
            ref="firstInputRef"
            placeholder="请输入织造条码"
            @keydown.enter="handleGetByBarcode"
          />
          <NButton
            type="info"
            secondary
            :loading="scanning"
            @click="handleGetByBarcode"
          >
            确认
          </NButton>
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="质检员"
          path="qltEmpId"
        >
          <NInput
            :value="formValue.qltEmpName"
            disabled
          />
        </NFormItemGi>
        <NFormItemGi
          v-if="formValue.secondTrans"
          span="6"
          path="secondTranQty"
          label="二等品"
        >
          <NInputNumber
            v-model:value="formValue.secondTranQty"
            :max="formSubmitValue.secondQty"
            placeholder="请输入二等品数"
          />
        </NFormItemGi>
        <NFormItemGi span="6">
          <NCheckbox
            :checked="formValue.secondTrans"
            label="是否转正品"
            @update:checked="(v: StringOrNumber | undefined) => {
              formValue.secondTrans = v
              if (!v) {
                formValue.secondTranQty = undefined
              }
            }"
          />
        </NFormItemGi>
      </NGrid>
    </NForm>
    <NForm
      ref="formSubmitRef"
      label-placement="left"
      :model="formSubmitValue"
      :rules="submitRules"
    >
      <NGrid
        :cols="24"
        :x-gap="20"
        responsive="screen"
        item-responsive
      >
        <NFormItemGi
          span="6"
          label="正品数"
          path="qty"
        >
          <NInputNumber
            ref="qtyInputRef"
            v-model:value="formSubmitValue.qty"
            clearable
            :show-button="false"
            :max="maxQty"
            :min="0"
            placeholder="请输入正品数"
            @update:value="handleQtyChange"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="二等品"
          path="secondQty"
        >
          <NInputNumber
            v-model:value="formSubmitValue.secondQty"
            clearable
            disabled
            :show-button="false"
            placeholder="按质检标准计算"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="可质检数"
          path="canBeInspectedQty"
        >
          <NInputNumber
            disabled
            :show-button="false"
            placeholder="扫码获取"
            :value="formSubmitValue.canBeInspectedQty"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="误差数"
          path="errorQty"
        >
          <NInputNumber
            :show-button="false"
            v-model:value="formSubmitValue.errorQty"
            @update:value="handleErrorQtyChange"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="所属组织"
          path="compId"
        >
          <SelectionWithStore
            v-model:value="formSubmitValue.compId"
            disabled
            :default-label="formSubmitValue.compName"
            placeholder="请选择所属组织"
            :store="useBaseOrganizationStore()"
            @update:side-value="(v: BaseOrganization) => {
              formSubmitValue.deptId = ''
              formSubmitValue.deptName = ''
              formSubmitValue.compName = (v as BaseOrganization)?.name
            }"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="所属部门"
          path="deptId"
        >
          <TreeSelectionWithStore
            v-model:value="formSubmitValue.deptId"
            disabled
            :node-id="formSubmitValue.compId"
            :default-label="formSubmitValue.deptName"
            :store="useBaseDepartmentStore()"
            placeholder="'请选择所属部门'"
            @update:side-value="(v: BaseDepartment) => {
              formSubmitValue.deptName = (v as BaseDepartment)?.name
            }"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="挡车工"
        >
          <NInput
            :value="formSubmitValue.empName"
            disabled
          />
        </NFormItemGi>

        <NFormItemGi
          span="6"
          label="机台"
          path="mcName"
        >
          <NInput
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.mcName"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="打样申请单号"
          path="prodOrderNo"
        >
          <NInput
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.prodOrderNo"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="打样货号"
          path="itemCode"
        >
          <NInput
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.itemCode"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="货品名称"
          path="itemName"
        >
          <NInput
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.itemName"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="部件"
          path="partsName"
        >
          <NInput
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.partsName"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="颜色"
          path="colorName"
        >
          <NInput
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.colorName"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="花型"
          path="styleName"
        >
          <NInput
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.styleName"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="题字色"
          path="fontName"
        >
          <NInput
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.fontName"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="尺码"
          path="sizeName"
        >
          <NInput
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.sizeName"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="织造配比"
          path="weavingRatioName"
        >
          <NInput
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.weavingRatioName"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="下机克重"
          path="logoutWeight"
        >
          <NInputNumber
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.logoutWeight"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="下机时间"
          path="logoutTime"
        >
          <NInputNumber
            disabled
            placeholder="扫码获取"
            :show-button="false"
            v-model:value="formSubmitValue.logoutTime"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="下机腰宽"
          path="logoutWidth"
        >
          <NInput
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.logoutWidth"
          />
        </NFormItemGi>
        <NFormItemGi
          span="6"
          label="染色备注"
          path="dyeMemo"
        >
          <NInput
            disabled
            placeholder="扫码获取"
            v-model:value="formSubmitValue.dyeMemo"
          />
        </NFormItemGi>
        <NFormItemGi span="6">
          <NButton
            type="primary"
            size="small"
            @click="handleSubmit"
          >
            提交质检
          </NButton>
        </NFormItemGi>
      </NGrid>
    </NForm>
    <NGrid
      :cols="24"
      :x-gap="20"
      responsive="screen"
      item-responsive
    >
      <NGridItem span="24 m:12 l:16">
        <NCard
          size="small"
          content-class="!p-0"
        >
          <NDataTable
            striped
            :scrollbar-props="{
              trigger: 'none'
            }"
            :bordered="false"
            :single-line="false"
            :scroll-x="calculateTableWidth(barcodeColumns)"
            :max-height="150"
            :row-key="(rowData: ProofingBomWeavingRatioDto) => rowData['index']"
            :columns="barcodeColumns"
            :data="scannedData"
          />
        </NCard>
      </NGridItem>
      <NGridItem span="24 m:12 l:8">
        <NCard
          size="small"
          content-class="!px-4"
        >
          <template #header>
            <NText
              type="primary"
              class="text-sm"
            >默认质检标准</NText>
            <div class="text-xs text-right">
              <span
                :class="{ 'text-error': (formSubmitValue.secondQty || 0) >= ((formSubmitValue.canBeInspectedQty || 0) - (formSubmitValue.errorQty || 0)) }"
              >
                剩余: {{ Math.max(0, (formSubmitValue.canBeInspectedQty || 0) -
                (formSubmitValue.errorQty || 0) - (formSubmitValue.secondQty || 0)) }}
              </span>
            </div>
          </template>
          <NForm size="small">
            <NGrid
              :cols="2"
              :x-gap="12"
              responsive="screen"
              item-responsive
            >
              <NFormItemGi
                v-for="item in formSubmitValue.qltStdDtos"
                :key="item.qltItemName"
                span="2 m:1"
                :label="item.qltItemName"
              >
                <NInputNumber
                  v-model:value="item.secondQty"
                  @update:value="handleDefectiveQtyChange(item, $event)"
                  :min="0"
                  :max="formSubmitValue.canBeInspectedQty - (formSubmitValue.errorQty || 0)"
                  :show-button="false"
                />
              </NFormItemGi>
            </NGrid>
          </NForm>
        </NCard>
      </NGridItem>
    </NGrid>
  </NCard>
</template>
