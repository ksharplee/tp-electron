<script setup lang="ts">
import { FlowerOutline } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <FlowerOutline />
  </NIcon>
</template>
