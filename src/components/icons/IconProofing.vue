<script setup lang="ts">
import { DesignServicesOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DesignServicesOutlined />
  </NIcon>
</template>
