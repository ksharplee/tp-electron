<script setup lang="ts">
import { OpenInFullRound } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <OpenInFullRound />
  </NIcon>
</template>
