<script setup lang="ts">
import { HandshakeRegular } from "@vicons/fa";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <HandshakeRegular />
  </NIcon>
</template>
