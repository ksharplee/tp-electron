<script setup lang="ts">
import { MoreVertOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <MoreVertOutlined />
  </NIcon>
</template>
