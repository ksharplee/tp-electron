<script setup lang="ts">
import { BrushPolygon } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <BrushPolygon />
  </NIcon>
</template>
