<script setup lang="ts">
import { LanguageOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <LanguageOutlined />
  </NIcon>
</template>
