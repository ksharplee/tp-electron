<script setup lang="ts">
import { Rotate360 } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <Rotate360 />
  </NIcon>
</template>
