<script setup lang="ts">
import { ContentCopyFilled } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ContentCopyFilled />
  </NIcon>
</template>
