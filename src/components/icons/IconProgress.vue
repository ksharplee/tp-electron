<script setup lang="ts">
import { InProgress } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <InProgress />
  </NIcon>
</template>
