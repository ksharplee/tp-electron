<script setup lang="ts">
import { Folder24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Folder24Regular />
  </NIcon>
</template>
