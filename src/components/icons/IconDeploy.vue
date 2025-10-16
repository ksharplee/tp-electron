<script setup lang="ts">
import { DeploymentPolicy } from "@vicons/carbon";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <DeploymentPolicy />
  </NIcon>
</template>
