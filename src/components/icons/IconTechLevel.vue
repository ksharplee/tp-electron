<script setup lang="ts">
import { IncreaseLevel } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <IncreaseLevel />
  </NIcon>
</template>
