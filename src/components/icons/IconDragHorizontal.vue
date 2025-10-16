<script setup lang="ts">
import { DragHorizontal } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DragHorizontal />
  </NIcon>
</template>
