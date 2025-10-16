<script setup lang="ts">
import { HourglassEmptyRound } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <HourglassEmptyRound />
  </NIcon>
</template>
