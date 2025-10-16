<script setup lang="ts">
import { Patient24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Patient24Regular />
  </NIcon>
</template>
