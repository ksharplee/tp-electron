<script setup lang="ts">
import { GroupPresentation } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <GroupPresentation />
  </NIcon>
</template>
