<script setup lang="ts">
import { RatioOneToOne24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <RatioOneToOne24Regular />
  </NIcon>
</template>
