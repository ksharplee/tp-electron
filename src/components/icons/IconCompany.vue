<script setup lang="ts">
import { LocationCompany } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <LocationCompany />
  </NIcon>
</template>
