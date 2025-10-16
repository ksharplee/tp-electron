<script setup lang="ts">
import { Template } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Template />
  </NIcon>
</template>
