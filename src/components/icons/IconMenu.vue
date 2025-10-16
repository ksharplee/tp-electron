<script setup lang="ts">
import { Menu } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Menu />
  </NIcon>
</template>
