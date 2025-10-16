<script setup lang="ts">
import { Ruler } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Ruler />
  </NIcon>
</template>
