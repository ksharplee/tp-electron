<script setup lang="ts">
import { TrayItemAdd20Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <TrayItemAdd20Regular />
  </NIcon>
</template>
