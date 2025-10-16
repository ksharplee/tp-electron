<script setup lang="ts">
import { ShirtOutline } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ShirtOutline />
  </NIcon>
</template>
