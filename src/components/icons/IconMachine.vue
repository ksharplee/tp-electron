<script setup lang="ts">
import { DesktopPulse24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DesktopPulse24Regular />
  </NIcon>
</template>
