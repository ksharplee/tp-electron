<script setup lang="ts">
import { CloseFullscreenRound } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CloseFullscreenRound />
  </NIcon>
</template>
