<script setup lang="ts">
import { EventSchedule } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <EventSchedule />
  </NIcon>
</template>
