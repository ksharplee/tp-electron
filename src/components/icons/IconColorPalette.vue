<script setup lang="ts">
import { Color24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Color24Regular />
  </NIcon>
</template>
