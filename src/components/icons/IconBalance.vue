<script setup lang="ts">
import { BalanceOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <BalanceOutlined />
  </NIcon>
</template>
