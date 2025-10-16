<script setup lang="ts">
import { Ruler } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Ruler />
  </NIcon>
</template>
