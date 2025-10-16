<script setup lang="ts">
import { ProgressBar } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ProgressBar />
  </NIcon>
</template>
