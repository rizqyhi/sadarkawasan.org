import { createRouter, createWebHistory } from 'vue-router'
import ConservationArea from './views/ConservationArea.vue'

const router = createRouter({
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
      meta: { title: 'Kenali Kawasan' },
      component: () => import('./views/ConservationAreaType.vue')
    },
    {
      path: '/kampanye',
      name: 'campaign',
      meta: { title: 'Kampanye' },
      component: () => import('./views/Campaign.vue')
    },
    {
      path: '/blog',
      name: 'blog',
      meta: { title: 'Blog' },
      component: () => import('./views/Blog.vue')
    },
    {
      path: '/tentang',
      name: 'about',
      meta: { title: 'Tentang' },
      component: () => import('./views/About.vue')
    }
  ]
})

router.afterEach(to => {
  document.title = to.meta.title ? `${to.meta.title} – SadarKawasan` : 'SadarKawasan'
})

export default router
