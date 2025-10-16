<script setup lang="ts">
import { BranchCompare24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <BranchCompare24Regular />
  </NIcon>
</template>
