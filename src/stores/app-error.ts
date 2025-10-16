import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'

export const useErrorStore = defineStore('app-error', () => {
  const asyncError: Ref<AxiosResponseInterceptorError | Error | null> = ref(null)

  const setError = (err: AxiosResponseInterceptorError) => {
    console.error(err)
    if (err.message?.includes('timeout')) {
      err.message = '网络错误'
    }
    // if (err.message.includes('Async component timed out')) {
    //   err.message = '异步组件缺失'
    // }
    if (err.message?.includes('code 500')) {
      err.message = '服务器错误'
    }
    err.name = '错误'
    asyncError.value = err
  }

  return { asyncError, setError }
})
