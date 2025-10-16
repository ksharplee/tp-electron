<script setup lang="ts">
import { Devices } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Devices />
  </NIcon>
</template>
