<script setup lang="ts">
import { type DataTableBaseColumn } from 'naive-ui';
import type { RowData } from 'naive-ui/es/data-table/src/interface';
import { ref } from 'vue';

enum MatchType {
  'startWith' = '开头是',
  'equal' = '等于',
  'include' = '包含'
}

const props = defineProps<{
  data: RowData[]
  column: DataTableBaseColumn & { matchType?: MatchType, keyWord?: string }
  hide: () => void
}>()
const emit = defineEmits<{
  'update:confirmed': []
}>()

const radioValue = ref(props.column.matchType || MatchType.equal)
const inputValue = ref(props.column.keyWord || '')

const handleConfirmExtra = () => {
  // eslint-disable-next-line vue/no-mutating-props
  props.column.keyWord = inputValue.value
  // eslint-disable-next-line vue/no-mutating-props
  props.column.matchType = radioValue.value
  if (props.data.length) {
    const mappedResult: string[] = props.data?.map(item => item[props.column.key])
    const result = mappedResult.filter(item => {
      if (radioValue.value === MatchType.equal) {
        return item.toLowerCase() === inputValue.value.toLowerCase()
      } else if (radioValue.value === MatchType.include) {
        return (item.toLowerCase()).includes(inputValue.value.toLowerCase())
      } else {
        return (item.toLowerCase()).startsWith(inputValue.value.toLowerCase())
      }
    })
    // eslint-disable-next-line vue/no-mutating-props
    props.column.filterOptionValues = result.length ? result : [`${Math.random()}`]
  }
  props.hide()
  emit('update:confirmed')
}

const handleResetExtra = () => {
  radioValue.value = MatchType.equal
  inputValue.value = ''
  // eslint-disable-next-line vue/no-mutating-props
  props.column.keyWord = ''
  // eslint-disable-next-line vue/no-mutating-props
  props.column.matchType = MatchType.equal
  // eslint-disable-next-line vue/no-mutating-props
  props.column.filterOptionValues = []
  props.hide()
}
</script>

<template>
  <NCard
    size="small"
    class="rounded-none !border-x-0 !border-t-0 max-w-72"
  >
    <NRadioGroup
      v-model:value="radioValue"
      class="mb-3 w-full"
    >
      <NFlex justify="space-around">
        <NRadio
          :value="MatchType.startWith"
          label="开头是"
        />
        <NRadio
          :value="MatchType.equal"
          label="等于"
        />
        <NRadio
          :value="MatchType.include"
          label="包含"
        />
      </NFlex>
    </NRadioGroup>
    <NInput
      v-model:value="inputValue"
      class="mb-4"
      placeholder="请输入关键字"
    />
    <NFlex justify="center">
      <NButton
        type="default"
        size="small"
        @click="handleResetExtra"
      >重置</NButton>
      <NButton
        type="primary"
        size="small"
        @click="handleConfirmExtra"
      >确认</NButton>
    </NFlex>
  </NCard>
</template>
