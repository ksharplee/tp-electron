<script setup lang="ts">
import { BoxCheckmark20Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <BoxCheckmark20Regular />
  </NIcon>
</template>
