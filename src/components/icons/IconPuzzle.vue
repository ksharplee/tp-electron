<script setup lang="ts">
import { PuzzlePiece24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <PuzzlePiece24Regular />
  </NIcon>
</template>
