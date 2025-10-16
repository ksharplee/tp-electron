<script setup lang="ts">
import { Organization24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Organization24Regular />
  </NIcon>
</template>
