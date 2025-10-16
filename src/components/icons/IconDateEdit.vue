<script setup lang="ts">
import { CalendarEdit16Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CalendarEdit16Regular />
  </NIcon>
</template>
