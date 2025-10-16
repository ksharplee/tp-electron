<script setup lang="ts">
import { ChevronDoubleRight20Filled } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ChevronDoubleRight20Filled />
  </NIcon>
</template>
