<script setup lang="ts">
import { ClipboardTaskListLtr24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ClipboardTaskListLtr24Regular />
  </NIcon>
</template>
