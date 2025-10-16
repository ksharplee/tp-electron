<script setup lang="ts">
import { DocumentBulletListOff24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DocumentBulletListOff24Regular />
  </NIcon>
</template>
