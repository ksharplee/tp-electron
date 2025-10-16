<script setup lang="ts">
import { Autosum24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Autosum24Regular />
  </NIcon>
</template>
