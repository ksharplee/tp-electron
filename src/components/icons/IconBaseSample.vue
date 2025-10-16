<script setup lang="ts">
import { CheckupList } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CheckupList />
  </NIcon>
</template>
