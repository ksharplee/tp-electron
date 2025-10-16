<script setup lang="ts">
import { BuildingInsights3 } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <BuildingInsights3 />
  </NIcon>
</template>
