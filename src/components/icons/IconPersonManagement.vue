<script setup lang="ts">
import { CalendarPerson24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CalendarPerson24Regular />
  </NIcon>
</template>
