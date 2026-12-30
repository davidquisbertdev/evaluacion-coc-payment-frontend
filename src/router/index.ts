import { createRouter, createWebHistory } from 'vue-router'
import PortalLayout from '@/layouts/PortalLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: PortalLayout,
      children: [
        { path: '', component: () => import('@/views/portal/RechargeView.vue') },
        { path: 'paquetes', component: () => import('@/views/portal/PackagesView.vue') },
        { path: 'facturas', component: () => import('@/views/portal/InvoicesView.vue') },
        { path: 'consulta', component: () => import('@/views/portal/TransactionView.vue') },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
