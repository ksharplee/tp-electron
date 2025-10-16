<script setup lang="ts">
import { CornerDownLeft } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CornerDownLeft />
  </NIcon>
</template>
