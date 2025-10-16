<script setup lang="ts">
import { TrashCan } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <TrashCan />
  </NIcon>
</template>
