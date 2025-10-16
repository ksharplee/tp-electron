<script setup lang="ts">
import { Map } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Map />
  </NIcon>
</template>
