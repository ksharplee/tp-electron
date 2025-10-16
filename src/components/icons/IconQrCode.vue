<script setup lang="ts">
import { QrCode } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <QrCode />
  </NIcon>
</template>
