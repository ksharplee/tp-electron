<script setup lang="ts">
import { EditCalendarOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <EditCalendarOutlined />
  </NIcon>
</template>
