<script setup lang="ts">
import { EyeOffOutline } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <EyeOffOutline />
  </NIcon>
</template>
