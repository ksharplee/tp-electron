<script setup lang="ts">
import { Layer24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Layer24Regular />
  </NIcon>
</template>
