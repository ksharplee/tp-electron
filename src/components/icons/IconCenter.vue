<script setup lang="ts">
import { CenterCircle } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CenterCircle />
  </NIcon>
</template>
