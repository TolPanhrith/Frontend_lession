import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import ProductsView from '@/views/ProductsView.vue'
import ContactsView from '@/views/ContactsView.vue'
import ProductsDetail from '@/views/ProductsDetail.vue'
import CartView from '@/views/CartView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/about",
      name: "about",
      component: AboutView,
    },
    {
      path: "/doma",
      name: "products",
      component: ProductsView,
    },
    {
      path: "/snoop_dogg",
      name: "Contact",
      component: ContactsView,
    },
    {
      path: "/products/:id",
      name: "Product-Detail",
      component: ProductsDetail,
    },
    {
      path: "/cart",
      name: "cart",
      component: CartView,
    },
  ],
});

export default router
