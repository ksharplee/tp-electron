<script setup lang="ts">
import { UserProfile } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <UserProfile />
  </NIcon>
</template>
