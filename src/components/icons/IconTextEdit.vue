<script setup lang="ts">
import { Text } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Text />
  </NIcon>
</template>
