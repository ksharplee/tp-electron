<script setup lang="ts">
import { DarkTheme20Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DarkTheme20Regular />
  </NIcon>
</template>
