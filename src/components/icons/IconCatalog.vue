<script setup lang="ts">
import { Catalog } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Catalog />
  </NIcon>
</template>
