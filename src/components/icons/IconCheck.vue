<script setup lang="ts">
import { Checkmark } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Checkmark />
  </NIcon>
</template>
