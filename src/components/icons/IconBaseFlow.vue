<script setup lang="ts">
import { Flowchart24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Flowchart24Regular />
  </NIcon>
</template>
