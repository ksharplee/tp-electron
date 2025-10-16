<script setup lang="ts">
import { BarcodeScanner24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <BarcodeScanner24Regular />
  </NIcon>
</template>
