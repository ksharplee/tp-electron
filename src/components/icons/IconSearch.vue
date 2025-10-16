<script setup lang="ts">
import { SearchRound } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <SearchRound />
  </NIcon>
</template>
