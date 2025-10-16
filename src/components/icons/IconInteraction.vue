<script setup lang="ts">
import { InteractionOutlined } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <InteractionOutlined />
  </NIcon>
</template>
