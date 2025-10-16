<script setup lang="ts">
import { Payment20Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Payment20Regular />
  </NIcon>
</template>
