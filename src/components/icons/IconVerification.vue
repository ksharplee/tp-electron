<script setup lang="ts">
import { DomainVerificationRound } from "@vicons/material";

withDefaults(defineProps<{
  size?: number | string
}>(), {
  size: 16
})
</script>

<template>
  <NIcon :size="size">
    <DomainVerificationRound />
  </NIcon>
</template>
