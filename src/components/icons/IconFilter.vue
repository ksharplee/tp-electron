<script setup lang="ts">
import { FilterEdit } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <FilterEdit />
  </NIcon>
</template>
