<template>
  <nav class="sticky top-0 z-50 backdrop-blur-md bg-black/80 border-b border-white/10">
    <div class="container mx-auto px-6 py-2">
      <div class="flex items-center justify-between">

        <!-- Logo -->
        <h1 class="text-2xl font-extrabold bg-yellow-500 bg-clip-text text-transparent">
          My Web
        </h1>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center gap-6 text-white">
          <RouterLink class="hover:text-yellow-300" to="/">
            Home
          </RouterLink>

          <RouterLink class="hover:text-yellow-300" to="/about">
            About
          </RouterLink>

          <RouterLink class="hover:text-yellow-300" to="/doma">
            Products
          </RouterLink>

          <RouterLink class="hover:text-yellow-300" to="/snoop_dogg">
            Contact
          </RouterLink>
        </div>

        <!-- Right Side -->
        <div class="flex items-center gap-3">

          <!-- Cart -->
          <RouterLink to="/cart"
            class="relative p-2 px-1.5 py-1.5 bg-yellow-400 text-black rounded-md hover:scale-105 transition">
            <ShoppingCart :stroke-width="2" />

            <!-- 🔥 BADGE -->
            <span v-if="CartStore.totalItem > 0"
              class="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
              {{ CartStore.totalItem }}
            </span>
          </RouterLink>

          <!-- Login -->
          <button class="flex items-center gap-2 bg-yellow-400 text-black px-1.5 py-1.5 rounded-md font-semibold hover:scale-105 hover:shadow-lg transition duration-300">
            <LogIn :size="15" />
            Login
          </button>

          <!-- Mobile Menu Button -->
          <button @click="showMenu = !showMenu" class="md:hidden text-white text-2xl hover:text-yellow-400 transition">
            ☰
          </button>

        </div>
      </div>

      <!-- Mobile Menu -->
      <div v-if="showMenu" class="md:hidden flex flex-col gap-3 mt-4 text-white">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/doma">Products</RouterLink>
        <RouterLink to="/snoop_dogg">Contact</RouterLink>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";
import { LogIn, ShoppingCart } from "lucide-vue-next";
import { useCartStore } from "@/stores/CartStore";

const showMenu = ref(false);
const CartStore = useCartStore();
</script>