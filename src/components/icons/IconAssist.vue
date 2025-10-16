<script setup lang="ts">
import { AssistantPhotoOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <AssistantPhotoOutlined />
  </NIcon>
</template>
