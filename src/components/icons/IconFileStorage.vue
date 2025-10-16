<script setup lang="ts">
import { VolumeFileStorage } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <VolumeFileStorage />
  </NIcon>
</template>
