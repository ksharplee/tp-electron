<script setup lang="ts">
import { ReorderFourOutline } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ReorderFourOutline />
  </NIcon>
</template>
