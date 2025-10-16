<script setup lang="ts">
import { EllipsisHorizontal } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <EllipsisHorizontal />
  </NIcon>
</template>
