<script setup lang="ts">
import { Box24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Box24Regular />
  </NIcon>
</template>
