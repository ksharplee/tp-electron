<script setup lang="ts">
import { DataBaseAlt } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DataBaseAlt />
  </NIcon>
</template>
