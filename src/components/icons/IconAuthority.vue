<script setup lang="ts">
import { TwoFactorAuthentication } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <TwoFactorAuthentication />
  </NIcon>
</template>
