<script setup lang="ts">
import { BorderFull } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <BorderFull />
  </NIcon>
</template>
