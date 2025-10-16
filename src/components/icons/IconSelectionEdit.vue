<script setup lang="ts">
import { MultiselectRtl16Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <MultiselectRtl16Regular />
  </NIcon>
</template>
