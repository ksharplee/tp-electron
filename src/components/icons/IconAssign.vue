<script setup lang="ts">
import { PersonAdd20Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <PersonAdd20Regular />
  </NIcon>
</template> 