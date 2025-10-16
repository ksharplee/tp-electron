<script setup lang="ts">
import { ClipboardTaskListRtl24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ClipboardTaskListRtl24Regular />
  </NIcon>
</template>
