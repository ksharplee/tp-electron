<script setup lang="ts">
import { UserRole } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <UserRole />
  </NIcon>
</template>
