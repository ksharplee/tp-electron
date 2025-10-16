<script setup lang="ts">
import { Password } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Password />
  </NIcon>
</template>
