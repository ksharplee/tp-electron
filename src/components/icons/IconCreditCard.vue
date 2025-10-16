<script setup lang="ts">
import { CreditCard } from "@vicons/tabler";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CreditCard />
  </NIcon>
</template>
