<script setup lang="ts">
import { DataUsage24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DataUsage24Regular />
  </NIcon>
</template>
