import { createRouter, createWebHistory } from 'vue-router'
import ConservationArea from './views/ConservationArea.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (to, from, savedPosition) => savedPosition || { top: 0 },
  routes: [
    {
      path: '/',
      name: 'conservation.map',
      component: ConservationArea
    },
    {
      path: '/kawasan/:id/:slug',
      name: 'conservation.detail',
      component: () => import('./views/ConservationAreaDetail.vue')
    },
    {
      path: '/jenis-kawasan',
      name: 'conservation.type',
      component: () => import('./views/ConservationAreaType.vue')
    },
    {
      path: '/kampanye',
      name: 'campaign',
      component: () => import('./views/Campaign.vue')
    },
    {
      path: '/blog',
      name: 'blog',
      component: () => import('./views/Blog.vue')
    },
    {
      path: '/tentang',
      name: 'about',
      component: () => import('./views/About.vue')
    }
  ]
})
