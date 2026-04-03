import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/home-view.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('../views/projects-view.vue'),
    },
    {
      path: '/logs',
      name: 'logs',
      component: () => import('../views/logs-view.vue'),
    },
    {
      path: '/method',
      name: 'method',
      component: () => import('../views/method-view.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/contact-view.vue'),
    }
  ],
})

export default router
