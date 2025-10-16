<script setup lang="ts" generic="T extends RowData">
import { calculateTableWidth } from '@/lib/functions';
import { createNormalColumnWithoutEllipsis, createSortColumn, createTableCellTextEditColumn } from '@/lib/tableColumnCreator';
import { useProduceSewingSheetStore } from '@/stores/produce-sewing-sheet';
import type { RowData, RowKey, TableColumn } from 'naive-ui/es/data-table/src/interface'
import { onMounted, ref, watch, type Ref } from 'vue';

const props = defineProps<{
  id?: string
  itemId?: string
  prodOrderId?: string
  disabled?: boolean
  sizeId?: string
  data: Partial<ProduceSewingSheetComponents>[]
}>()
const emit = defineEmits<{
  'reload': []
}>()

const selected = ref<string[]>([])
const tableData = ref<Partial<ProduceSewingSheetComponents>[]>([])
const tableColumns: Ref<TableColumn<Partial<ProduceSewingSheetComponents>>[]> = ref([])
const store = useProduceSewingSheetStore()
const fixedColumns = [
  createSortColumn(),
  createNormalColumnWithoutEllipsis({
    title: '部位', key: 'cptsName', align: 'left'
  }),
  createNormalColumnWithoutEllipsis({
    title: '尺码', key: 'sizeName', align: 'left'
  }),
  createTableCellTextEditColumn({
    title: '度法', key: 'degreeMethod', align: 'left',
  }, {
    disabled: () => props.disabled
  }),
  createTableCellTextEditColumn({
    title: '公差+', key: 'toleranceAdd', align: 'left',
  }, {
    disabled: () => props.disabled
  }),
  createTableCellTextEditColumn({
    title: '公差-', key: 'toleranceSub', align: 'left',
  }, {
    disabled: () => props.disabled
  }),
  createTableCellTextEditColumn({
    title: '标准尺寸', key: 'sizeValue', align: 'left',
  }, {
    disabled: () => props.disabled
  }),
  createTableCellTextEditColumn({
    title: '实际尺寸', key: 'rySizeValue', align: 'left',
  }, {
    disabled: () => props.disabled
  }),
  createTableCellTextEditColumn({
    title: '备注', key: 'memo', align: 'left',
  }, {
    disabled: () => props.disabled
  })
]
const loading = ref(false)
const columns: Ref<TableColumn<Partial<ProduceSewingSheetComponents>>[]> = ref([...fixedColumns])

const getPostData = () => {
  return tableData.value
}

const setLocalData = () => {
  tableData.value = props.data.length ? [...props.data] : []
}

const getSizeList = () => {
  if (props.prodOrderId) {
    store.getSizeList({ sizeId: props.sizeId, itemId: props.itemId, prodOrderId: props.prodOrderId }).then(res => {
      tableData.value = [...res]
    })
  }
}

watch(() => props.data, () => {
  setLocalData()
})

// watch(() => [props.itemId, props.prodOrderId, props.sizeId], () => {
//   getSizeList()
// })

onMounted(() => {
  if (!props.id) {
    getSizeList()
  }
  setLocalData()
})

defineExpose({
  getPostData,
})
</script>

<template>
  <div>
    <NDataTable
      striped
      :scrollbar-props="{
        trigger: 'none'
      }"
      :loading="loading"
      :max-height="300"
      :single-line="false"
      :checked-row-keys="selected"
      :scroll-x="calculateTableWidth(tableColumns)"
      :row-key="(rowData: ProduceSewingSheetComponents) => rowData['seqNumber']"
      :columns="tableColumns.length ? tableColumns : columns"
      :data="tableData"
      @update:checked-row-keys="(v: string[]) => {
        selected = v
      }"
    />
  </div>
</template>
