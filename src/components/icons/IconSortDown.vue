<script setup lang="ts">
import { ArrowSortDown24Filled } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ArrowSortDown24Filled />
  </NIcon>
</template>
