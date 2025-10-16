<script setup lang="ts">
import { AreaCustom } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <AreaCustom />
  </NIcon>
</template>
