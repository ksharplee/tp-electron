<script setup lang="ts">
import { useElementSize } from '@vueuse/core';
import { inject, ref, type Ref } from 'vue';

const props = withDefaults(defineProps<{
  show: boolean
  isModal?: boolean
  title?: string
  batchSelect?: boolean
  isBatchSelected?: boolean
  maskClosable?: boolean
  permissionCode?: string
  initialMaximum?: boolean
  modalClass?: string
  allowMaximum?: boolean
  isFirstDrawer?: boolean
  hideFooter?: boolean
}>(), {
  initialMaximum: true
})

const emit = defineEmits<{
  'update:show': [boolean]
  'after-leave': []
  'after-enter': []
  'content-height-change': [number, boolean]
  'update:batch-select': [boolean]
}>()

const handleUpdateShow = (value: boolean) => {
  emit('update:show', value)
}

const handleAfterLeave = () => {
  emit('after-leave')
}
const modalRef = ref()
const handleAfterEnter = () => {
  emit('after-enter')
  modalRef.value?.setIsMaximized(true)
}
const drawerContentRef = ref()
const { height: drawerContentHeight } = useElementSize(drawerContentRef)

const handleBatchSelect = () => {
  emit('update:batch-select', !props.isBatchSelected)
}

const handleContentHeightChange = (height: number, isMaximized: boolean) => {
  emit('content-height-change', height, isMaximized)
}

const fullScreen = inject<Ref<boolean>>('fullScreen', ref(false))
</script>

<template>
  <CustomModal
    v-if="isModal"
    ref="modalRef"
    :show="show"
    :title="title"
    :mask-closable="maskClosable"
    :permission-code="permissionCode"
    :modal-class="modalClass"
    :initial-maximum="initialMaximum"
    :allow-maximum="allowMaximum"
    :hide-bottom="hideFooter"
    @update:show="handleUpdateShow"
    @after-leave="handleAfterLeave"
    @after-enter="handleAfterEnter"
    @content-height-change="handleContentHeightChange"
  >
    <slot />
    <template #action>
      <slot name="action" />
    </template>
    <template #action-prefix>
      <slot name="action-prefix" />
    </template>
  </CustomModal>

  <NDrawer
    v-else
    :show="show"
    width="100%"
    class="bg-mode"
    :class="isFirstDrawer ? 'h-full' : (fullScreen ? 'h-full' : 'h-[calc(100%+54px)]')"
    :to="fullScreen ? 'body' : '#drawer-target'"
    :mask-closable="false"
    :show-mask="false"
    @update:show="handleUpdateShow"
    @after-enter="handleAfterEnter"
    @after-leave="handleAfterLeave"
  >
    <NDrawerContent ref="drawerContentRef">
      <FormTitle
        class="-mx-6 -mt-4"
        :allow-maximum="allowMaximum"
        :title="title"
        @close="emit('update:show', false)"
        doc-status="0"
      />
      <div :style="{
        height: drawerContentHeight - 44 - 40 - (!hideFooter ? 60 : 0) + 'px'
      }">
        <slot />
      </div>
      <template
        #footer
        v-if="!hideFooter"
      >
        <NFlex
          justify="space-between"
          class="w-full"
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
          <NFlex>
            <slot name="action" />
            <NButton
              secondary
              type="error"
              size="small"
              @click="emit('update:show', false)"
            >
              退出
            </NButton>
          </NFlex>
        </NFlex>
      </template>
    </NDrawerContent>
  </NDrawer>
</template>
