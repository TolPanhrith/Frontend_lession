import { createRouter, createWebHistory } from "vue-router";

import HomeView from "@/views/HomeView.vue";
import AboutView from "@/views/AboutView.vue";

const router = createRouter({
  history: createWebHistory(),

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
  path: '/cart',
  component: () => import('@/views/CartPage.vue'),   // ← must be views/
},
{
  path: '/checkout',
  component: () => import('@/views/CheckoutPage.vue'), // ← must be views/
},
  ],
});

export default router;
