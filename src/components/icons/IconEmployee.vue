<script setup lang="ts">
import { Person24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Person24Regular />
  </NIcon>
</template>
