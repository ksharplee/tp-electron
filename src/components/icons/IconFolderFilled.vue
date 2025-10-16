<script setup lang="ts">
import { FolderOpen24Filled } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <FolderOpen24Filled />
  </NIcon>
</template>
