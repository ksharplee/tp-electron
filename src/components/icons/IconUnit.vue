<script setup lang="ts">
import { LayersOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <LayersOutlined />
  </NIcon>
</template>
