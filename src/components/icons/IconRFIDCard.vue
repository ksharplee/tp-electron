<script setup lang="ts">
import { CreditCardPerson24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <CreditCardPerson24Regular />
  </NIcon>
</template>
