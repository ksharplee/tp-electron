<script setup lang="ts">
import { PlusRound } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <PlusRound />
  </NIcon>
</template>
