<script setup lang="ts">
import { CaretDown } from "@vicons/fa";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CaretDown />
  </NIcon>
</template>
