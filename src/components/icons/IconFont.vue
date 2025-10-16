<script setup lang="ts">
import { TextFont24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <TextFont24Regular />
  </NIcon>
</template>
