<script setup lang="ts">
import { computed, ref } from 'vue';

const { show, title, value, modalClass, extra } = defineProps<{
  show: boolean
  title?: string
  value?: number
  extra?: boolean
  modalClass?: string
}>()
const emit = defineEmits<{
  'update:show': [boolean]
  'update:value': [number]
  'update:cancel': []
}>()

const text = ref('0')

// 格式化函数
function formatNumberString(numStr: string | number) {
  // 转换为字符串
  if (typeof numStr !== 'string') {
    numStr = String(numStr);
  }

  // 检查是否以小数点结尾
  const endsWithDot = numStr.endsWith('.');

  // 移除所有已有逗号（但保留末尾的点号）
  numStr = numStr.replace(/,/g, '');

  // 处理负数
  const isNegative = numStr.startsWith('-');
  const absStr = isNegative ? numStr.slice(1) : numStr;

  // 分割整数和小数部分（如果有）
  const [integerPart, decimalPart = ''] = absStr.split('.');

  // 从右向左每三位添加逗号（仅对整数部分）
  const formattedInteger = integerPart!.replace(/\d(?=(\d{3})+(\.|$))/g, '$&,');

  // 拼接结果，保留末尾的点号（如果有）
  let result = (isNegative ? '-' : '') + formattedInteger;
  if (decimalPart) {
    result += '.' + decimalPart;
  }
  if (endsWithDot && !decimalPart) {
    result += '.';
  }

  return result;
}
const regex = /,/ig;

const number = computed(() => {
  const toConvert = text.value.replace(regex, '')
  // console.log(' number - toConvert:', toConvert);
  return text.value ? text.value.includes('.') ? parseFloat(toConvert) : parseInt(toConvert) : 0
})

const handleKeyDown = (event: KeyboardEvent) => {
  if (event.preventDefault) {
    event.preventDefault()
  }
  switch (event.code) {
    case 'Numpad0':
    case 'Digit0':
      if (text.value.length === 1 && text.value === '0') return
      text.value += '0'
      break;
    case 'Numpad1':
    case 'Digit1':
      if (text.value.length === 1 && text.value === '0') {
        text.value = '1'
      } else {
        text.value += '1'
      }
      break;
    case 'Numpad2':
    case 'Digit2':
      if (text.value.length === 1 && text.value === '0') {
        text.value = '2'
      } else {
        text.value += '2'
      }
      break;
    case 'Numpad3':
    case 'Digit3':
      if (text.value.length === 1 && text.value === '0') {
        text.value = '3'
      } else {
        text.value += '3'
      }
      break;
    case 'Numpad4':
    case 'Digit4':
      if (text.value.length === 1 && text.value === '0') {
        text.value = '4'
      } else {
        text.value += '4'
      }
      break;
    case 'Numpad5':
    case 'Digit5':
      if (text.value.length === 1 && text.value === '0') {
        text.value = '5'
      } else {
        text.value += '5'
      }
      break;
    case 'Numpad6':
    case 'Digit6':
      if (text.value.length === 1 && text.value === '0') {
        text.value = '6'
      } else {
        text.value += '6'
      }
      break;
    case 'Numpad7':
    case 'Digit7':
      if (text.value.length === 1 && text.value === '0') {
        text.value = '7'
      } else {
        text.value += '7'
      }
      break;
    case 'Numpad8':
    case 'Digit8':
      if (text.value.length === 1 && text.value === '0') {
        text.value = '8'
      } else {
        text.value += '8'
      }
      break;
    case 'Numpad9':
    case 'Digit9':
      if (text.value.length === 1 && text.value === '0') {
        text.value = '9'
      } else {
        text.value += '9'
      }
      break;
    case 'NumpadDecimal':
    case 'Period':
      if (text.value.includes('.')) return
      text.value += '.'
      break;
    case 'NumpadEnter':
    case 'Enter':
      // console.log(' handleKeydownEvent - event:', event);
      emit('update:value', number.value)
      emit('update:show', false)
      break;
    case 'Backspace':
      if (text.value.length === 1) {
        text.value = '0'
        return
      }
      text.value = text.value.substring(0, text.value.length - 1)
      break;

    default:
      // console.log(' handleKeydownEvent - event:', event);
      break;
  }

  text.value = formatNumberString(text.value)
}

// // 添加和移除事件监听器
// onMounted(() => {
// });
// onUnmounted(() => {
// });

const handleAfterEnter = () => {
  document.addEventListener('keydown', handleKeyDown);
  if (value) {
    text.value = formatNumberString(value)
  } else {
    text.value = '0'
  }
}

const handleAfterLeave = () => {
  document.removeEventListener('keydown', handleKeyDown);

}
</script>

<template>
  <CustomModal
    hide-bottom
    :show="show"
    :modal-class="modalClass ? modalClass : 'max-w-sm'"
    :title="title || '数量'"
    @after-enter="handleAfterEnter"
    @after-leave="handleAfterLeave"
    @update:show="emit('update:show', $event)"
  >
    <NFlex class="w-full">
      <div class="flex-grow">
        <div class="mb-4">
          <NInput
            v-model:value="text"
            readonly
            size="large"
            status="warning"
          />
        </div>
        <div class="-mx-1">
          <table class="table table-number-keyboard w-full">
            <tbody>
              <tr>
                <td width="27%">
                  <NButton
                    class="w-full h-11"
                    type="info"
                    tertiary
                    @click="handleKeyDown({ code: 'Digit7' } as KeyboardEvent)"
                  >7</NButton>
                </td>
                <td width="27%">
                  <NButton
                    class="w-full h-11"
                    tertiary
                    type="info"
                    @click="handleKeyDown({ code: 'Digit8' } as KeyboardEvent)"
                  >8</NButton>
                </td>
                <td width="27%">
                  <NButton
                    class="w-full h-11"
                    tertiary
                    type="info"
                    @click="handleKeyDown({ code: 'Digit9' } as KeyboardEvent)"
                  >9</NButton>
                </td>
                <td>
                  <NButton
                    class="w-full h-11"
                    type="warning"
                    secondary
                    @click="handleKeyDown({ code: 'Backspace' } as KeyboardEvent)"
                  >删除</NButton>
                </td>
              </tr>
              <tr>
                <td width="27%">
                  <NButton
                    class="w-full h-11"
                    tertiary
                    type="info"
                    @click="handleKeyDown({ code: 'Digit4' } as KeyboardEvent)"
                  >4</NButton>
                </td>
                <td width="27%">
                  <NButton
                    class="w-full h-11"
                    tertiary
                    type="info"
                    @click="handleKeyDown({ code: 'Digit5' } as KeyboardEvent)"
                  >5</NButton>
                </td>
                <td width="27%">
                  <NButton
                    class="w-full h-11"
                    tertiary
                    type="info"
                    @click="handleKeyDown({ code: 'Digit6' } as KeyboardEvent)"
                  >6</NButton>
                </td>
                <td>
                  <NButton
                    class="w-full h-11"
                    type="warning"
                    secondary
                    @click="text = '0'"
                  >清零</NButton>
                </td>
              </tr>
              <tr>
                <td width="27%">
                  <NButton
                    class="w-full h-11"
                    tertiary
                    type="info"
                    @click="handleKeyDown({ code: 'Digit1' } as KeyboardEvent)"
                  >1</NButton>
                </td>
                <td width="27%">
                  <NButton
                    class="w-full h-11"
                    tertiary
                    type="info"
                    @click="handleKeyDown({ code: 'Digit2' } as KeyboardEvent)"
                  >2</NButton>
                </td>
                <td width="27%">
                  <NButton
                    class="w-full h-11"
                    tertiary
                    type="info"
                    @click="handleKeyDown({ code: 'Digit3' } as KeyboardEvent)"
                  >3</NButton>
                </td>
                <td rowspan="2">
                  <NButton
                    class="w-full h-[100px]"
                    type="warning"
                    secondary
                    @click="emit('update:value', number)"
                  >确认</NButton>
                </td>
              </tr>
              <tr>
                <td width="27%">
                  <NButton
                    class="w-full h-11"
                    tertiary
                    type="info"
                    @click="handleKeyDown({ code: 'Digit0' } as KeyboardEvent)"
                  >0</NButton>
                </td>
                <td width="27%">
                  <NButton
                    class="w-full h-11"
                    tertiary
                    type="info"
                    @click="handleKeyDown({ code: 'NumpadDecimal' } as KeyboardEvent)"
                  >.</NButton>
                </td>
                <td width="27%">
                  <NButton
                    class="w-full h-11"
                    type="info"
                    tertiary
                    @click="() => {
                      emit('update:cancel')
                      emit('update:show', false)
                    }"
                  >取消</NButton>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div
        v-if="extra"
        class="flex-grow"
      >
        <slot name="extra" />
      </div>
    </NFlex>
  </CustomModal>
</template>

<style>
.table-number-keyboard td {
  padding: 4px
}
</style>
