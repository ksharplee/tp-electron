<script setup lang="ts">
import { Users } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Users />
  </NIcon>
</template>
