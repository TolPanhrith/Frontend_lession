import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import("@/views/HomeView.vue"),
  },
  {
    path: "/products",
    name: "ProductListing",
    component: () => import("@/views/ProductListingView.vue"),
  },
  {
    path: "/product/:id",
    name: "ProductDetails",
    component: () => import("@/views/ProductDetailsView.vue"),
    props: true,
  },
  {
    path: "/cart",
    name: "Cart",
    component: () => import("@/views/CartView.vue"),
  },
  {
    path: "/checkout",
    name: "Checkout",
    component: () => import("@/views/CheckoutView.vue"),
  },
  {
    path: "/success",
    name: "OrderSuccess",
    component: () => import("@/views/OrderSuccessView.vue"),
  },
  {
    path: "/wishlist",
    name: "Wishlist",
    component: () => import("@/views/WishlistView.vue"),
  },
  {
    path: "/profile",
    name: "Profile",
    component: () => import("@/views/ProfileView.vue"),
  },
  {
    path: "/auth",
    name: "Auth",
    component: () => import("@/views/AuthView.vue"),
  },
  {
    path: "/admin",
    name: "AdminDashboard",
    component: () => import("@/views/AdminDashboardView.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: "smooth" };
  },
});

export default router;
