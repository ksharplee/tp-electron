<script setup lang="ts">
import { WindowWrench24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <WindowWrench24Regular />
  </NIcon>
</template>
