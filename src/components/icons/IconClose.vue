<script setup lang="ts">
import { Close } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Close />
  </NIcon>
</template>
