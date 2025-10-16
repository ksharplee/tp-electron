<script setup lang="ts">
import { DocumentDismiss20Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DocumentDismiss20Regular />
  </NIcon>
</template> 