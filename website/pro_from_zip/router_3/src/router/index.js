import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Products from '@/views/Products.vue'
import AboutView from '@/views/AboutView.vue'
import Contact from '@/views/Contact.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/products',
      component: Products
    },
    {
      path: '/about',
      component: AboutView
    },
    {
      path: '/contact',
      component: Contact
    },
  ],
})

export default router
