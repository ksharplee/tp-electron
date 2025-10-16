<script setup lang="ts">
import { Edit } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Edit />
  </NIcon>
</template>
