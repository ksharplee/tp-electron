<script setup lang="ts">
import { CalculateOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CalculateOutlined />
  </NIcon>
</template>
