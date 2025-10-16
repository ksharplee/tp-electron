<script setup lang="ts">
import { PeopleTeam24Regular } from "@vicons/fluent";

defineProps<{
  size?: number | string
}>()
</script>

<template>
  <NIcon :size="size">
    <PeopleTeam24Regular />
  </NIcon>
</template>
