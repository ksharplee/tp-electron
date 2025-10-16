<script setup lang="ts">
import { LoadingOutlined } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <LoadingOutlined />
  </NIcon>
</template>
