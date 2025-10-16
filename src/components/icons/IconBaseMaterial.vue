<script setup lang="ts">
import { DatabaseOutlined } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DatabaseOutlined />
  </NIcon>
</template>
