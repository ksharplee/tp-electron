<script setup lang="ts">
import { MenuFoldOutlined } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <MenuFoldOutlined />
  </NIcon>
</template>
