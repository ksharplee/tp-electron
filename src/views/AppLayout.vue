<script setup lang="ts">
import { NLayout } from 'naive-ui';


</script>

<template>
  <div class="min-h-screen">
    <RouterView v-slot="{ Component }">
      <Transition
        name="fade-enlarge"
        mode="out-in"
      >
        <KeepAlive>
          <Component
            :is="Component"
            :key="$route.name"
          />
        </KeepAlive>
      </Transition>
    </RouterView>
  </div>
</template>
