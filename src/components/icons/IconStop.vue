<script setup lang="ts">
import { StopOutlined } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <StopOutlined />
  </NIcon>
</template>
