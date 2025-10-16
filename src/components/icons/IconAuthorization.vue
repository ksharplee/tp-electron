<script setup lang="ts">
import { ShieldLock24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ShieldLock24Regular />
  </NIcon>
</template>
