<script setup lang="ts">
import { SaveAltRound } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <SaveAltRound />
  </NIcon>
</template>
