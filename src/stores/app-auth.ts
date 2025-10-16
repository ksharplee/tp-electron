import { setErrorToStore } from '@/lib/functions'
import { authRequest } from '@/lib/requests'
import { StorageSerializers, useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { computed, ref, type Ref } from 'vue'

export const useAuthStore = defineStore('app-auth', () => {
  // const { clearMenuStore, clearLocalStorage } = useAppMenuStore()

  const user: Ref<User | null> = useStorage('user', null, undefined, {
    serializer: StorageSerializers.object,
  })
  const accessToken = useStorage('access-token', null)
  const refreshToken = useStorage('refresh-token', null)
  const isLoginExpired = ref(false)

  const selfCollect = computed(
    () =>
      !!user.value?.authorities?.find(
        item => item.authority === '18787695656646',
      ),
  )

  const loadUser = async () => {
    const res = (await authRequest.getUser())?.data
    if (res.code === 200) {
      user.value = {
        ...user.value,
        ...res.data,
      }
      return Promise.resolve()
    } else {
      return Promise.reject(res.message)
    }
  }

  const loginAsync = async (params: LoginRequestParams) => {
    const res = (await authRequest.login(params))?.data
    if (res.code === 200) {
      accessToken.value = res.data.token
      refreshToken.value = res.data.refreshToken
      if (`${res.data.firstLogin}` === '0') {
        return Promise.resolve(res.data)
      } else {
        user.value = {
          ...res.data,
        }
        // 登录后获取用户信息
        // const prevUser = localStorage.getItem('prev-user')
        // if (prevUser !== user.value?.username) {
        //   clearLocalStorage()
        // }
        await loadUser()
        return Promise.resolve()
      }
    } else {
      // setErrorToStore(res)
      return Promise.reject(res.message)
    }
  }

  const logoutAsync = async () => {
    const res = (await authRequest.logout())?.data
    if (res.code === 200) {
      clearAuthStore()
      return Promise.resolve()
    } else {
      return Promise.reject(res.message)
    }
  }

  const refreshAccessToken = async () => {
    const res = (
      await authRequest.refreshToken({ token: refreshToken.value || '' })
    )?.data

    if (res.code === 200) {
      accessToken.value = res.data.token
      refreshToken.value = res.data.refreshToken
      return Promise.resolve(res.data.token)
    } else {
      // refresh-token not found
      clearAuthStore()
      return Promise.reject(res.message)
    }
  }

  const clearAuthStore = () => {
    // 设置登录过期标志
    isLoginExpired.value = true

    accessToken.value = null
    refreshToken.value = null
    user.value = null
    // clearMenuStore()
    location.href = '/login'
  }

  // const tokenExpiration = (token: string): number => {
  //   const payload = token.split('.')[1]
  //   const decode = atob(payload)
  //   return JSON.parse(decode).exp
  // }

  // const accessTokenExpiration = ref(
  //   new Date(tokenExpiration(accessToken.value!) * 1000),
  // )
  // const refreshTokenExpiration = ref(
  //   new Date(tokenExpiration(refreshToken.value!) * 1000),
  // )

  // 是否是管理员 用来控制是否显示列表设置的配置项tab
  // 1.管理员  2.小组管理员  3.操作员
  const isAdminForBillConfig = computed(() => user.value?.isAdmin === '1')

  return {
    user,
    loadUser,
    loginAsync,
    logoutAsync,
    refreshAccessToken,
    accessToken,
    clearAuthStore,
    selfCollect,
    // accessTokenExpiration,
    // refreshTokenExpiration,
    isAdminForBillConfig,
    isLoginExpired,
  }
})
