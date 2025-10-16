<script setup lang="ts">
import { Currency } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Currency />
  </NIcon>
</template>
