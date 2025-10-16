<script setup lang="ts">
import { VehicleBus24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <VehicleBus24Regular />
  </NIcon>
</template>
