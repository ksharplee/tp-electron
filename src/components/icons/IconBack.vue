<script setup lang="ts">
import { CornerDownRight } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CornerDownRight />
  </NIcon>
</template>
