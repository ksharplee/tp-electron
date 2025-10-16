<script setup lang="ts">
import { Building } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Building />
  </NIcon>
</template>
