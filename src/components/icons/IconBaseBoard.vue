<script setup lang="ts">
import { Board24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Board24Regular />
  </NIcon>
</template>
