<script setup lang="ts">
import { ColorizeOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ColorizeOutlined />
  </NIcon>
</template>
