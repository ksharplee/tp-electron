<script setup lang="ts">
import { dateZhCN, lightTheme, zhCN } from "naive-ui";
import { lightThemeOverrides } from '@/plugins/theme-variables';
</script>

<template>
  <NConfigProvider
    :theme="lightTheme"
    :locale="zhCN"
    :date-locale="dateZhCN"
    :theme-overrides="lightThemeOverrides"
  >
    <NLoadingBarProvider>
      <NNotificationProvider
        :max="3"
        placement="top"
      >
        <NDialogProvider>
          <NMessageProvider>
            <RouterView />
          </NMessageProvider>
        </NDialogProvider>
      </NNotificationProvider>
    </NLoadingBarProvider>
  </NConfigProvider>
</template>
