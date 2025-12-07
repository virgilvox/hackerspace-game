import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/learn',
      name: 'learn',
      component: () => import('@/views/Learn.vue')
    },
    {
      path: '/simulation',
      name: 'simulation',
      component: () => import('@/views/Simulation.vue')
    },
    {
      path: '/members',
      name: 'members',
      component: () => import('@/views/Members.vue')
    },
    {
      path: '/governance',
      name: 'governance',
      component: () => import('@/views/Governance.vue')
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('@/views/Projects.vue')
    },
    {
      path: '/resources',
      name: 'resources',
      component: () => import('@/views/Resources.vue')
    },
    {
      path: '/events',
      name: 'events',
      component: () => import('@/views/Events.vue')
    },
    {
      path: '/finances',
      name: 'finances',
      component: () => import('@/views/Finances.vue')
    },
    {
      path: '/trust',
      name: 'trust',
      component: () => import('@/views/Trust.vue')
    },
    {
      path: '/conflict',
      name: 'conflict',
      component: () => import('@/views/Conflict.vue')
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router