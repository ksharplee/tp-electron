<script setup lang="ts">
import { ScanDash24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ScanDash24Regular />
  </NIcon>
</template>
