<script setup lang="ts">
import { Refresh } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Refresh />
  </NIcon>
</template>
