<script setup lang="ts">
import { useDialogWithDefaults, useNotificationWithDefaults } from '@/lib/composable'
import { useAuthStore } from '@/stores/app-auth'
import { useErrorStore } from '@/stores/app-error'
import { onErrorCaptured } from 'vue'


const { dialogWarning, dialogError } = useDialogWithDefaults()
const { notifySuccess, notifyError } = useNotificationWithDefaults()
const errorStore = useErrorStore()
const authStore = useAuthStore()

onErrorCaptured((
  err: unknown,
  // instance: ComponentPublicInstance | null,
  // info: string
) => {
  errorStore.$state.asyncError = new Error(`${err}`)
})


errorStore.$subscribe((mutation: unknown, state: { asyncError: AxiosResponseInterceptorError | Error | null }) => {
  if (state.asyncError) {
    dialogError({
      content: `${state.asyncError.name}: ${state.asyncError.message}`,
    })
  }
})

// 使用 $subscribe 订阅 authStore 的变化
// authStore.$subscribe((mutation, state) => {
//   if (state.isLoginExpired) {
//     notifyError({
//       content: '登录已过期, 请重新登录',
//     })
//     // 重置状态，避免重复通知
//     authStore.isLoginExpired = false
//   }
// })
</script>

<template>
  <div class="min-h-screen">
    <RouterView v-slot="{ Component }">
      <Transition
        name="fade-enlarge"
        mode="out-in"
      >
        <Component
          :is="Component"
          :key="$route.name"
        />
      </Transition>
    </RouterView>
  </div>
</template>
