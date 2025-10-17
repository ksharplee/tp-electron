<script setup lang="ts">
import { useStorage } from '@vueuse/core';
import { computed, nextTick, onDeactivated, onMounted, onUnmounted, ref, watch } from 'vue';

const props = withDefaults(defineProps<{
  show: boolean
  modalClass?: string
  headerClass?: string
  contentClass?: string
  title?: string
  batchSelect?: boolean
  loading?: boolean
  initialMaximum?: boolean
  permissionCode?: string
  displayDirective?: 'if' | 'show'
  hideCancel?: boolean
  allowMaximum?: boolean // 是否允许最大化
  hideBottom?: boolean // 是否隐藏底部
  isBatchSelected?: boolean
  resizable?: boolean // 是否允许调整大小
  minWidth?: number
  minHeight?: number
  maxWidth?: number
  maxHeight?: number
}>(), {
  initialMaximum: true
})
const emit = defineEmits<{
  'update:show': [boolean]
  'after-leave': []
  'after-enter': []
  'maximize-change': [boolean]
  'content-height-change': [number, boolean]
  'update:batch-select': [boolean]
  'resize': [{ width: number, height: number }]
  'close-icon-click': [] // 新增：关闭图标点击事件
}>()

const customModalMap = useStorage<KeyValuePair>('custom-modal-map', {})
const isMaximized = ref(false)
const scrollContentRef = ref<HTMLElement | null>(null)
const contentHeight = ref(0)
const isDragging = ref(false)
const startPosition = ref({ x: 0, y: 0 })
const startSize = ref<{
  width: number
  height: number
  left?: number
  top?: number
}>({ width: 0, height: 0 })
const currentSize = ref({ width: 0, height: 0 })
const cardRef = ref(null)
const currentDirection = ref('')

// 计算尺寸边界
const minWidth = computed(() => props.minWidth || 300)
const minHeight = computed(() => props.minHeight || 200)
const maxWidth = computed(() => props.maxWidth || window.innerWidth * 0.9)
const maxHeight = computed(() => props.maxHeight || window.innerHeight * 0.9)

const setIsMaximized = (isMax: boolean) => {
  if (props.initialMaximum) {
    isMaximized.value = isMax
  }
}

// 计算滚动区域的样式
const scrollbarStyle = computed(() => {
  if (isMaximized.value) {
    return {
      height: '100%',
      overflow: 'auto'
    }
  }
  return {
    maxHeight: '80vh',
    overflow: 'auto'
  }
})

// 计算内容高度
const calculateContentHeight = () => {
  if (scrollContentRef.value) {
    const modalElement = scrollContentRef.value.closest('.n-modal')
    if (modalElement) {
      const headerHeight = modalElement.querySelector('.n-card-header')?.clientHeight || 0
      const actionHeight = modalElement.querySelector('.n-card__action')?.clientHeight || 0
      const totalHeight = modalElement.clientHeight
      const actualContentHeight = totalHeight - headerHeight - actionHeight - 26
      contentHeight.value = actualContentHeight
      emit('content-height-change', actualContentHeight, isMaximized.value)
    }
  }
}

// 初始化监听器
onMounted(() => {
  calculateContentHeight()
  window.addEventListener('resize', calculateContentHeight)
})

onUnmounted(() => {
  window.removeEventListener('resize', calculateContentHeight)
})

// 监听最大化状态变化
watch(isMaximized, () => {
  nextTick(() => {
    calculateContentHeight()
  })
})

// 开始拖动
const startDrag = (e: { preventDefault: () => void; clientX: any; clientY: any; }, direction: string) => {
  if (isMaximized.value || !props.resizable) return

  e.preventDefault()
  isDragging.value = true
  startPosition.value = { x: e.clientX, y: e.clientY }

  // 获取当前模态框元素
  const modalElement = document.querySelector('.n-modal-container .n-modal:not([style*="display: none"])') as HTMLElement
  if (modalElement) {
    // 获取当前尺寸和位置
    const rect = modalElement.getBoundingClientRect()
    startSize.value = {
      width: rect.width,
      height: rect.height,
      left: rect.left,
      top: rect.top
    }
    currentSize.value = { ...startSize.value }

    // 保存调整方向
    currentDirection.value = direction
  }

  // 添加全局事件
  document.addEventListener('mousemove', handleDrag)
  document.addEventListener('mouseup', stopDrag)
}

// 处理拖动
const handleDrag = (e: { clientX: number; clientY: number; }) => {
  if (!isDragging.value) return

  const deltaX = e.clientX - startPosition.value.x
  const deltaY = e.clientY - startPosition.value.y

  // 获取模态框元素
  const modalElement = document.querySelector('.n-modal-container .n-modal:not([style*="display: none"])') as HTMLElement
  if (!modalElement) return

  let newWidth = startSize.value.width
  let newHeight = startSize.value.height
  let newTransformX = null
  let newTransformY = null

  // 根据方向调整大小和位置
  const direction = currentDirection.value

  // 水平方向调整
  if (direction.includes('e')) { // 右侧
    newWidth = Math.min(
      Math.max(startSize.value.width + deltaX, minWidth.value),
      maxWidth.value
    )
  } else if (direction.includes('w')) { // 左侧
    const possibleWidth = Math.min(
      Math.max(startSize.value.width - deltaX, minWidth.value),
      maxWidth.value
    )
    if (possibleWidth !== startSize.value.width) {
      const widthDiff = startSize.value.width - possibleWidth
      newWidth = possibleWidth

      // 计算新的位置，保持右侧不变
      const transformStyle = modalElement.style.transform
      const transformMatch = transformStyle.match(/translate\(([^,]+),\s*([^)]+)\)/)
      if (transformMatch) {
        const currentX = parseFloat(transformMatch[1] || '')
        newTransformX = currentX + widthDiff
      }
    }
  }

  // 垂直方向调整
  if (direction.includes('s')) { // 底部
    newHeight = Math.min(
      Math.max(startSize.value.height + deltaY, minHeight.value),
      maxHeight.value
    )
  } else if (direction.includes('n')) { // 顶部
    const possibleHeight = Math.min(
      Math.max(startSize.value.height - deltaY, minHeight.value),
      maxHeight.value
    )
    if (possibleHeight !== startSize.value.height) {
      const heightDiff = startSize.value.height - possibleHeight
      newHeight = possibleHeight

      // 计算新的位置，保持底部不变
      const transformStyle = modalElement.style.transform
      const transformMatch = transformStyle.match(/translate\(([^,]+),\s*([^)]+)\)/)
      if (transformMatch) {
        const currentY = parseFloat(transformMatch[2] || '')
        newTransformY = currentY + heightDiff
      }
    }
  }

  // 更新尺寸
  currentSize.value = {
    width: newWidth,
    height: newHeight
  }

  // 应用新尺寸
  modalElement.style.width = `${newWidth}px`
  modalElement.style.height = `${newHeight}px`

  // 应用新位置（如果需要）
  if (newTransformX !== null || newTransformY !== null) {
    const transformStyle = modalElement.style.transform
    const transformMatch = transformStyle.match(/translate\(([^,]+),\s*([^)]+)\)/)
    if (transformMatch) {
      const currentX = newTransformX !== null ? newTransformX : parseFloat(transformMatch[1] || '')
      const currentY = newTransformY !== null ? newTransformY : parseFloat(transformMatch[2] || '')
      modalElement.style.transform = `translate(${currentX}px, ${currentY}px)`
    }
  }

  // 同时调整卡片内容区域大小，防止内容溢出
  const cardElement = modalElement.querySelector('.n-card') as HTMLElement
  if (cardElement) {
    cardElement.style.width = '100%'
    cardElement.style.height = '100%'

    // 同时更新内部内容区域高度
    const contentElement = cardElement.querySelector('.n-card__content') as HTMLElement
    if (contentElement) {
      contentElement.style.height = 'calc(100% - 24px)' // 减去内边距确保不溢出
    }
  }

  // 重新计算内容高度
  calculateContentHeight()
}

// 停止拖动
const stopDrag = () => {
  if (isDragging.value) {
    isDragging.value = false

    // 移除全局事件
    document.removeEventListener('mousemove', handleDrag)
    document.removeEventListener('mouseup', stopDrag)

    // 发送尺寸变化事件
    emit('resize', currentSize.value)
  }
}

const handleClose = () => {
  // 先触发关闭图标点击事件，让父组件处理清理逻辑
  emit('close-icon-click')
  // 然后更新显示状态
  emit('update:show', false)
  if (props.permissionCode) {
    customModalMap.value[props.permissionCode] = false
  }
}

const toggleMaximize = () => {
  isMaximized.value = !isMaximized.value
  emit('maximize-change', isMaximized.value)
}

onDeactivated(() => {
  emit('update:show', false)
})

const handleBatchSelect = () => {
  emit('update:batch-select', !props.isBatchSelected)
}

// 暴露给外部的方法和属性
defineExpose({
  contentHeight,
  setIsMaximized,
  calculateContentHeight
})
</script>

<template>
  <NModal
    ref="cardRef"
    :draggable="{ bounds: 'none' }"
    preset="card"
    class="custom-modal-class pointer-events-auto flex flex-col"
    :content-class="contentClass"
    :class="[
      modalClass || 'max-w-screen-lg',
      isMaximized && '!w-full !h-screen !max-w-none !top-0 !left-0 !right-0 !bottom-0 !m-0'
    ]"
    :style="isMaximized ? { position: 'fixed' } : {}"
    header-class="bg-modal-header mb-4 !py-4 flex-shrink-0"
    :show="show"
    :loading="loading"
    :display-directive="displayDirective || 'if'"
    :mask-closable="false"
    :esc-close="true"
    @close="handleClose"
    @after-leave="emit('after-leave')"
    @after-enter="emit('after-enter')"
  >
    <!-- 调整大小的手柄 -->
    <template v-if="resizable && !isMaximized">
      <!-- 边缘手柄 -->
      <div
        class="resize-handle resize-e"
        @mousedown="(e) => startDrag(e, 'e')"
      ></div>
      <div
        class="resize-handle resize-s"
        @mousedown="(e) => startDrag(e, 's')"
      ></div>
      <div
        class="resize-handle resize-w"
        @mousedown="(e) => startDrag(e, 'w')"
      ></div>
      <div
        class="resize-handle resize-n"
        @mousedown="(e) => startDrag(e, 'n')"
      ></div>

      <!-- 角落手柄 -->
      <div
        class="resize-handle resize-se"
        @mousedown="(e) => startDrag(e, 'se')"
      ></div>
      <div
        class="resize-handle resize-sw"
        @mousedown="(e) => startDrag(e, 'sw')"
      ></div>
      <div
        class="resize-handle resize-ne"
        @mousedown="(e) => startDrag(e, 'ne')"
      ></div>
      <div
        class="resize-handle resize-nw"
        @mousedown="(e) => startDrag(e, 'nw')"
      ></div>
    </template>

    <template #header>
      <NFlex
        align="center"
        justify="space-between"
      >
        <NH6
          prefix="bar"
          class="!mb-0"
        >
          <NText type="primary">
            {{ title }}
          </NText>
        </NH6>
        <NTooltip
          v-if="allowMaximum"
          trigger="hover"
        >
          <template #trigger>
            <NButton
              quaternary
              size="tiny"
              class="!px-1 !h-[22px] !bg-transparent"
              @click="toggleMaximize"
            >
              <IconFullScreenMaximize
                size="14"
                v-if="!isMaximized"
              />
              <IconFullScreenMinimize
                size="14"
                v-else
              />
            </NButton>
          </template>
          全屏
        </NTooltip>
      </NFlex>
    </template>

    <!-- 固定区域 -->
    <div class="flex-shrink-0">
      <slot name="fixed" />
    </div>

    <!-- 滚动区域 -->
    <div
      class="flex-1 min-h-0"
      :class="{
        'h-full': isMaximized
      }"
    >
      <NScrollbar
        :style="scrollbarStyle"
        :content-class="`${isMaximized ? 'h-full' : ''}`"
      >
        <div
          ref="scrollContentRef"
          :class="{
            'h-full': isMaximized
          }"
        >
          <slot />
        </div>
      </NScrollbar>
    </div>

    <template #action>
      <NFlex
        v-if="!hideBottom"
        class="flex-shrink-0"
      >
        <NFlex
          align="center"
          size="small"
        >
          <slot name="action-prefix"></slot>
          <NButton
            v-if="batchSelect"
            size="small"
            secondary
            type="info"
            @click="handleBatchSelect"
          >
            <template #icon>
              <IconCheckCircle v-if="isBatchSelected" />
              <IconCircle v-else />
            </template>
            {{ isBatchSelected ? '取消全选' : '全选' }}
          </NButton>
        </NFlex>
        <NFlex
          size="small"
          class="ml-auto"
        >
          <slot name="action"></slot>
          <NButton
            v-if="!hideCancel"
            type="default"
            secondary
            size="small"
            @click="handleClose"
          >取消</NButton>
        </NFlex>
      </NFlex>
    </template>
  </NModal>
</template>

<style scoped>
.custom-modal-class {
  transition: all 0.3s ease;
}

.fixed-area {
  margin-bottom: 16px;
}

:deep(.n-card-header) {
  flex-shrink: 0;
}

:deep(.n-card__content) {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 0;
  overflow: hidden;
}

:deep(.n-card__action) {
  flex-shrink: 0;
  padding: 12px 24px;
}

:deep(.n-scrollbar) {
  height: 100%;
}

:deep(.n-scrollbar-rail) {
  right: 0;
}

/* 调整大小的手柄基本样式 */
.resize-handle {
  position: absolute;
  z-index: 2000;
  background-color: transparent;
}

/* 边缘手柄 */
.resize-e {
  top: 0;
  right: 0;
  width: 6px;
  height: 100%;
  cursor: e-resize;
}

.resize-s {
  bottom: 0;
  left: 0;
  width: 100%;
  height: 6px;
  cursor: s-resize;
}

.resize-w {
  top: 0;
  left: 0;
  width: 6px;
  height: 100%;
  cursor: w-resize;
}

.resize-n {
  top: 0;
  left: 0;
  width: 100%;
  height: 6px;
  cursor: n-resize;
}

/* 角落手柄 */
.resize-se {
  right: 0;
  bottom: 0;
  width: 14px;
  height: 14px;
  cursor: se-resize;
}

.resize-sw {
  left: 0;
  bottom: 0;
  width: 14px;
  height: 14px;
  cursor: sw-resize;
}

.resize-ne {
  right: 0;
  top: 0;
  width: 14px;
  height: 14px;
  cursor: ne-resize;
}

.resize-nw {
  left: 0;
  top: 0;
  width: 14px;
  height: 14px;
  cursor: nw-resize;
}
</style>
