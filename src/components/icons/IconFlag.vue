<script setup lang="ts">
import { FlagOutline } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <FlagOutline />
  </NIcon>
</template>
