<script setup lang="ts">
import { Circle24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Circle24Regular />
  </NIcon>
</template>
