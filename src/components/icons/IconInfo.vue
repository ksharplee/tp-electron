<script setup lang="ts">
import { Info24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Info24Regular />
  </NIcon>
</template>
