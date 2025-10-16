<script setup lang="ts">
import { Print24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Print24Regular />
  </NIcon>
</template>
