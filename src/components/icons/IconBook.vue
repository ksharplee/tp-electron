<script setup lang="ts">
import { Book } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Book />
  </NIcon>
</template>
