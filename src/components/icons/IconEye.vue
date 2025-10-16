<script setup lang="ts">
import { EyeOutline } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <EyeOutline />
  </NIcon>
</template>
