<script setup lang="ts">
import { SettingsOutline } from "@vicons/ionicons5";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <SettingsOutline />
  </NIcon>
</template>
