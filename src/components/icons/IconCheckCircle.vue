<script setup lang="ts">
import { CheckmarkCircle24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CheckmarkCircle24Regular />
  </NIcon>
</template>
