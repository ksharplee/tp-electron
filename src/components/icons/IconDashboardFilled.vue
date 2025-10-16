<script setup lang="ts">
import { DashboardFilled } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DashboardFilled />
  </NIcon>
</template>
