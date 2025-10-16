<script setup lang="ts">
import { FilterEdit } from "@vicons/carbon";

defineProps<{
  size?: number | string
  active?: boolean
}>()
</script>

<template>
  <NIcon :size="size" :color="active ? '#18a058' : undefined">
    <FilterEdit />
  </NIcon>
</template> 