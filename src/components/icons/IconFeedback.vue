<script setup lang="ts">
import { PersonFeedback20Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <PersonFeedback20Regular />
  </NIcon>
</template>
