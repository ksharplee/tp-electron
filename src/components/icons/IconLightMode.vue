<script setup lang="ts">
import { DarkModeOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DarkModeOutlined />
  </NIcon>
</template>
