<script setup lang="ts">
import { ContactCard24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <ContactCard24Regular />
  </NIcon>
</template>
