<script setup lang="ts">
import { SortDown, SortUp } from "@vicons/fa";

defineProps<{
  size?: number | string
  order?: 'ascend' | 'descend' | false
}>()
</script>

<template>
  <div class="sort-icon-container">
    <NIcon :size="size" :color="order === 'ascend' ? '#18a058' : '#c2c2c2'" class="sort-up">
      <SortUp />
    </NIcon>
    <NIcon :size="size" :color="order === 'descend' ? '#18a058' : '#c2c2c2'" class="sort-down">
      <SortDown />
    </NIcon>
  </div>
</template>

<style scoped>
.sort-icon-container {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: -8px;
}

.sort-up, .sort-down {
  transition: color 0.3s ease;
}

.sort-up {
  margin-bottom: -8px;
}

.sort-down {
  margin-top: -8px;
}
</style> 