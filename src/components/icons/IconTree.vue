<script setup lang="ts">
import { TextBulletListTree24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <TextBulletListTree24Regular />
  </NIcon>
</template>
