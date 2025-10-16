<script setup lang="ts">
import { Save20Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Save20Regular />
  </NIcon>
</template>
