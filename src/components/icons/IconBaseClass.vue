<script setup lang="ts">
import { Bus } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Bus />
  </NIcon>
</template>
