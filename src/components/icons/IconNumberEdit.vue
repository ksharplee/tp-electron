<script setup lang="ts">
import { SortDescendingNumbers } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <SortDescendingNumbers />
  </NIcon>
</template>
