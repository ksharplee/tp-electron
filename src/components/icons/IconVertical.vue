<script setup lang="ts">
import { TextDirectionVertical24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <TextDirectionVertical24Regular />
  </NIcon>
</template>
