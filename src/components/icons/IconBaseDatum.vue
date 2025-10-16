<script setup lang="ts">
import { StickyNote2Outlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <StickyNote2Outlined />
  </NIcon>
</template>
