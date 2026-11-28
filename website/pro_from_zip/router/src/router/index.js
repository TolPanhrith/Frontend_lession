import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import Contact from '@/views/Contact.vue'
import UserView from '@/views/UserView.vue'
import UserDetail from '@/views/UserDetail.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
     path:'/about',
     component: AboutView
    },
    {
      path:'/contact',
      component: Contact
    },
    {
      path:'/user',
      component: UserView
    },
    // Dynamic route
    {
    path: '/users/:id',
    component: UserDetail
    },
    {
      path:'/users/:id',
      component: UserDetail
    }
  ],
})

export default router
