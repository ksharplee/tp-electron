<script setup lang="ts">
import { Product } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Product />
  </NIcon>
</template>
