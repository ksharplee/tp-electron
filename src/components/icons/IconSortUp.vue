<script setup lang="ts">
import { ArrowSortUp24Filled } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ArrowSortUp24Filled />
  </NIcon>
</template>
