<script setup lang="ts">
import { TicketDiagonal24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <TicketDiagonal24Regular />
  </NIcon>
</template>
