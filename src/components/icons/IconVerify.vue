<script setup lang="ts">
import { CheckmarkDoneOutline } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CheckmarkDoneOutline />
  </NIcon>
</template>
