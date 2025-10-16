<script setup lang="ts">
import { VehicleTruckCube24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <VehicleTruckCube24Regular />
  </NIcon>
</template>
