<script setup lang="ts">
import { FormatColorFillRound } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <FormatColorFillRound />
  </NIcon>
</template>
