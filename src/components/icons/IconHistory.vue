<script setup lang="ts">
import { ManageHistoryOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ManageHistoryOutlined />
  </NIcon>
</template>
