<script setup lang="ts">
import { TextEditStyle24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <TextEditStyle24Regular />
  </NIcon>
</template>
