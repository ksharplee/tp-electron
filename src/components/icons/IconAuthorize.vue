<script setup lang="ts">
import { KeyMultiple20Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <KeyMultiple20Regular />
  </NIcon>
</template>
