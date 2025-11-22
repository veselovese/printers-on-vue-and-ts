import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PrinterView from '@/views/PrinterView.vue'
import FigureView from '@/views/FigureView.vue'
import CoilView from '@/views/CoilView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/printers',
      name: 'printers',
      component: PrinterView,
    },
    {
      path: '/figures',
      name: 'figures',
      component: FigureView,
    },
    {
      path: '/coils',
      name: 'coils',
      component: CoilView,
    }
  ],
})

export default router
