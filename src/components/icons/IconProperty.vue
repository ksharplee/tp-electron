<script setup lang="ts">
import { PropertySafetyOutlined } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <PropertySafetyOutlined />
  </NIcon>
</template>
