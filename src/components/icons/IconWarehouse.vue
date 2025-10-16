<script setup lang="ts">
import { BuildingWarehouse } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <BuildingWarehouse />
  </NIcon>
</template>
