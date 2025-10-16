<script setup lang="ts">
import { DarkModeFilled } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DarkModeFilled />
  </NIcon>
</template>
