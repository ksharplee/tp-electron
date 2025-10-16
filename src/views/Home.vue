<script setup lang="ts">
import { useStorage } from '@vueuse/core';
import type { RowData } from 'naive-ui/es/data-table/src/interface';
import { ShirtOutline } from "@vicons/ionicons5";
import { WindowWrench24Regular, BoxCheckmark20Regular } from "@vicons/fluent";
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/app-auth';
import { computed } from 'vue';

const router = useRouter()
const authStore = useAuthStore()
const checkSheetPermissionId = '19562907623104'
const checkSheetIsAvailable = computed(() => authStore.$state.user?.authorities?.find(item => item.authority === checkSheetPermissionId))
const sewingSheetPermissionId = '19589450456000'
const sewingSheetIsAvailable = computed(() => authStore.$state.user?.authorities?.find(item => item.authority === sewingSheetPermissionId))
const whiteBilletInspectionPermissionId = '19165007006400'
const whiteBilletInspectionIsAvailable = computed(() => authStore.$state.user?.authorities?.find(item => item.authority === whiteBilletInspectionPermissionId))
</script>

<template>
  <NFlex
    align="center"
    justify="center"
    vertical
    class="min-h-screen"
  >
    <NFlex
      :wrap="false"
      :size="24"
    >
      <NCard
        class="min-w-40 text-center shadow-lg"
        content-style="padding:0"
      >
        <NButton
          type="primary"
          class="!h-full !py-8"
          block
          ghost
          :disabled="!whiteBilletInspectionIsAvailable"
          @click="router.push({ name: 'white-billet-inspection' })"
        >
          <div>
            <NText type="primary">
              <NIcon :size="64">
                <ShirtOutline />
              </NIcon>
            </NText>
            <NH1>
              <NText type="primary">台检</NText>
            </NH1>
          </div>
        </NButton>
      </NCard>
      <NCard
        class="min-w-40 text-center shadow-lg"
        content-style="padding:0"
      >
        <NButton
          type="info"
          class="!h-full !py-8"
          block
          ghost
          :disabled="!checkSheetIsAvailable"
          @click="router.push({ name: 'check-sheet' })"
        >
          <div>
            <NText type="info">
              <NIcon :size="64">
                <WindowWrench24Regular />
              </NIcon>
            </NText>
            <NH1>
              <NText type="info">分检
              </NText>
            </NH1>
          </div>
        </NButton>
      </NCard>
      <NCard
        class="min-w-40 text-center shadow-lg"
        content-style="padding:0"
        @click="router.push({ name: 'sewing-sheet' })"
      >
        <NButton
          type="warning"
          class="!h-full !py-8"
          block
          ghost
          :disabled="!sewingSheetIsAvailable"
        >
          <div>
            <NText type="warning">
              <NIcon :size="64">
                <BoxCheckmark20Regular />
              </NIcon>
            </NText>
            <NH1>
              <NText type="warning">尾检</NText>
            </NH1>
          </div>
        </NButton>
      </NCard>
    </NFlex>
    <div class="mt-12">
      <NButton
        quaternary
        type="info"
      ><span class="underline underline-offset-4" @click="authStore.logoutAsync()">退出登录</span></NButton>
    </div>
  </NFlex>
</template>
