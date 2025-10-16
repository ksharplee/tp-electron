<script setup lang="ts">
import { SendAlt } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <SendAlt />
  </NIcon>
</template>
