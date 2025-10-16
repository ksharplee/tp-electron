<script setup lang="ts">
import { LockOpen24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <LockOpen24Regular />
  </NIcon>
</template>
