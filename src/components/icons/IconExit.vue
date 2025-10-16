<script setup lang="ts">
import { ExitOutline } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ExitOutline />
  </NIcon>
</template>
