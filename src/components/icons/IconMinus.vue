<script setup lang="ts">
import { MinusRound } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <MinusRound />
  </NIcon>
</template>
