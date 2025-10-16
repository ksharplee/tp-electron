<script setup lang="ts">
import { PageNumber } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <PageNumber />
  </NIcon>
</template>
