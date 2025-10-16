<script setup lang="ts">
import { LockClosed24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <LockClosed24Regular />
  </NIcon>
</template>
