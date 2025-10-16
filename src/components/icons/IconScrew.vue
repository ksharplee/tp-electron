<script setup lang="ts">
import { WrenchScrewdriver20Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <WrenchScrewdriver20Regular />
  </NIcon>
</template>
