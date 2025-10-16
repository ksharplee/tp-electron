<script setup lang="ts">
import { TextDirectionHorizontalRight24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <TextDirectionHorizontalRight24Regular />
  </NIcon>
</template>
