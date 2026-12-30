import { createRouter, createWebHistory } from 'vue-router'
import PortalLayout from '@/layouts/PortalLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'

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
    {
      path: '/admin',
      component: AdminLayout,
      children: [
        { path: '', component: () => import('@/views/admin/DashboardView.vue') },
        { path: 'operadores', component: () => import('@/views/admin/OperatorsView.vue') },
        { path: 'servicios', component: () => import('@/views/admin/ServicesView.vue') },
        { path: 'paquetes', component: () => import('@/views/admin/PackagesView.vue') },
        { path: 'transacciones', component: () => import('@/views/admin/TransactionsView.vue') },
        { path: 'clientes', component: () => import('@/views/admin/CustomersView.vue') },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
