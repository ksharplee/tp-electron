<script setup lang="ts">
import { PriceCheckRound } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <PriceCheckRound />
  </NIcon>
</template>
