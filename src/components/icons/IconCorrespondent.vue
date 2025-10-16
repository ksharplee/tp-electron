<script setup lang="ts">
import { ChangeCatalog } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ChangeCatalog />
  </NIcon>
</template>
