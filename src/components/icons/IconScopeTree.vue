<script setup lang="ts">
import { TreeView } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <TreeView />
  </NIcon>
</template>
