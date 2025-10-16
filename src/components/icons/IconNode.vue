<script setup lang="ts">
import { NodeIndexOutlined } from "@vicons/antd";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <NodeIndexOutlined />
  </NIcon>
</template>
