<script setup lang="ts">
import { Undo } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Undo />
  </NIcon>
</template>
