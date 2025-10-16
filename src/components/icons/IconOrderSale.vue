<script setup lang="ts">
import { List } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <List />
  </NIcon>
</template>
