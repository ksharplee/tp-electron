<script setup lang="ts">
import { ArrowUpload24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ArrowUpload24Regular />
  </NIcon>
</template>
