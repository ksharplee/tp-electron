<script setup lang="ts">
import { BarChartOutline } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <BarChartOutline />
  </NIcon>
</template>
