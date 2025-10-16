<script setup lang="ts">
import { CloudMonitoring } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CloudMonitoring />
  </NIcon>
</template>
