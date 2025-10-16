<script setup lang="ts">
import { ReturnDownBack } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ReturnDownBack />
  </NIcon>
</template>
