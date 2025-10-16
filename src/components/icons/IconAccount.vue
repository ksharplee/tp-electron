<script setup lang="ts">
import { AccountCircleOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <AccountCircleOutlined />
  </NIcon>
</template>
