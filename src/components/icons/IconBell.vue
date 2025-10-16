<script setup lang="ts">
import { Notification } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Notification />
  </NIcon>
</template>
