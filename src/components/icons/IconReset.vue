<script setup lang="ts">
import { ArrowReset24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ArrowReset24Regular />
  </NIcon>
</template>
