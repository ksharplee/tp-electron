<script setup lang="ts">
import { ArrowMove20Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ArrowMove20Regular />
  </NIcon>
</template>
