<script setup lang="ts">
import { Report } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Report />
  </NIcon>
</template>
