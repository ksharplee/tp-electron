<script setup lang="ts">
import { ChevronDown } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ChevronDown />
  </NIcon>
</template>
