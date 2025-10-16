<script setup lang="ts">
import { Education } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Education />
  </NIcon>
</template>
