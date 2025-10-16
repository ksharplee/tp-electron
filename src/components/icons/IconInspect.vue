<script setup lang="ts">
import { Inspection } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Inspection />
  </NIcon>
</template>
