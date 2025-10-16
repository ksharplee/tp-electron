<script setup lang="ts">
import { ChecklistOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ChecklistOutlined />
  </NIcon>
</template>
