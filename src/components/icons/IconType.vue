<script setup lang="ts">
import { MergeTypeOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <MergeTypeOutlined />
  </NIcon>
</template>
