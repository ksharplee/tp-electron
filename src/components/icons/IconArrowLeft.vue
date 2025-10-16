<script setup lang="ts">
import { ArrowBarToLeft } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ArrowBarToLeft />
  </NIcon>
</template>
