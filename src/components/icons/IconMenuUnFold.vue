<script setup lang="ts">
import { MenuUnfoldOutlined } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <MenuUnfoldOutlined />
  </NIcon>
</template>
