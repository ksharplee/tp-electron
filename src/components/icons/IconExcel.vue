<script setup lang="ts">
import { FileExcelOutlined } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <FileExcelOutlined />
  </NIcon>
</template>
