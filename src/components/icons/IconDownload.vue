<script setup lang="ts">
import { ArrowDownload24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ArrowDownload24Regular />
  </NIcon>
</template>
