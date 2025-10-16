<script setup lang="ts">
import { BoxMultiple24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <BoxMultiple24Regular />
  </NIcon>
</template>
