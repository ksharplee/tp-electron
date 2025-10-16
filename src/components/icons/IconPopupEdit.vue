<script setup lang="ts">
import { FolderOpenOutlined } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <FolderOpenOutlined />
  </NIcon>
</template>
