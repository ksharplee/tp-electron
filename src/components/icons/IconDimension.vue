<script setup lang="ts">
import { Dimensions } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Dimensions />
  </NIcon>
</template>
