<script setup lang="ts">
import { Clean } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Clean />
  </NIcon>
</template>
