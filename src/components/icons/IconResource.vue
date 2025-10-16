<script setup lang="ts">
import { PermDataSettingOutlined } from "@vicons/material";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <PermDataSettingOutlined />
  </NIcon>
</template>
