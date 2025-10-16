<script setup lang="ts">
import { People24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <People24Regular />
  </NIcon>
</template>
