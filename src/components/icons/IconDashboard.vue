<script setup lang="ts">
import { DashboardOutlined } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DashboardOutlined />
  </NIcon>
</template>
