<script setup lang="ts">
import { NotInterestedRound } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <NotInterestedRound />
  </NIcon>
</template>
