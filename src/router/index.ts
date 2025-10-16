import { useAuthStore } from '@/stores/app-auth'
import { useStorage } from '@vueuse/core'
import { storeToRefs } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue'),
  },
  {
    path: '/',
    // route level code-splitting
    // this generates a separate chunk (About.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import('../views/AppLayout.vue'),
    children: [
      {
        path: '/',
        name: 'home',
        component: () => import('../views/Home.vue'),
        meta: {
          key: 'home',
        },
      },
      {
        path: '/check-sheet',
        name: 'check-sheet',
        component: () => import('../views/CheckSheet.vue'),
        meta: {
          key: 'check-sheet',
        },
      },
      {
        path: '/sewing-sheet',
        name: 'sewing-sheet',
        component: () => import('../views/SewingSheet.vue'),
        meta: {
          key: 'sewing-sheet',
        },
      },
      {
        path: '/white-billet-inspection',
        name: 'white-billet-inspection',
        component: () => import('../views/WhiteBilletInspection.vue'),
        meta: {
          key: 'white-billet-inspection',
        },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
  routes,
})

router.beforeEach((_to, from, next) => {
  const { accessToken, user } = storeToRefs(useAuthStore())
  // console.log('🚀 - user:', user.value)
  // console.log('🚀 - accessToken:', accessToken.value)

  if (_to.path !== '/login' && (!accessToken.value || !user.value)) {
    next('/login')
  } else {
    next()
  }
})

export default router
