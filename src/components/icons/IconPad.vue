<script setup lang="ts">
import { BoxPadding } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <BoxPadding />
  </NIcon>
</template>
