import { useAuthStore } from '@/stores/app-auth'
import { storeToRefs } from 'pinia'
import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import Login from '../views/Login.vue'
import AppLayout from '../views/AppLayout.vue'
import Home from '../views/Home.vue'
import CheckSheet from '../views/CheckSheet.vue'
import SewingSheet from '../views/SewingSheet.vue'
import WhiteBilletInspection from '../views/WhiteBilletInspection.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: Login,
  },
  {
    path: '/',
    // route level code-splitting
    // this generates a separate chunk (About.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: AppLayout,
    children: [
      {
        path: '/',
        name: 'home',
        component: Home,
        meta: {
          key: 'home',
        },
      },
      {
        path: '/check-sheet',
        name: 'check-sheet',
        component: CheckSheet,
        meta: {
          key: 'check-sheet',
        },
      },
      {
        path: '/sewing-sheet',
        name: 'sewing-sheet',
        component: SewingSheet,
        meta: {
          key: 'sewing-sheet',
        },
      },
      {
        path: '/white-billet-inspection',
        name: 'white-billet-inspection',
        component: WhiteBilletInspection,
        meta: {
          key: 'white-billet-inspection',
        },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHashHistory(),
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
