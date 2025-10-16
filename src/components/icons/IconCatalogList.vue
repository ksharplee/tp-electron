<script setup lang="ts">
import { CalendarOutlined } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CalendarOutlined />
  </NIcon>
</template>
