<script setup lang="ts">
import { CropSquareTwotone } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CropSquareTwotone />
  </NIcon>
</template>
