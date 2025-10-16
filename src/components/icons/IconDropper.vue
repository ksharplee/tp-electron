<script setup lang="ts">
import { Eyedropper24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Eyedropper24Regular />
  </NIcon>
</template>
