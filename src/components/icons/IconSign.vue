<script setup lang="ts">
import { DocumentCheckmark20Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DocumentCheckmark20Regular />
  </NIcon>
</template> 