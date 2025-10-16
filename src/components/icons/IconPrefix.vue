<script setup lang="ts">
import { Autoprefixer } from "@vicons/fa";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Autoprefixer />
  </NIcon>
</template>
