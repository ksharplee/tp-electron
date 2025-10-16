<script setup lang="ts">
import { Categories } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Categories />
  </NIcon>
</template>
