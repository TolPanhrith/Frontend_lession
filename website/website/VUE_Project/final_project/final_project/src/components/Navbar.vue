<template>
  <nav
    class="sticky top-0 z-50 backdrop-blur-md bg-black/80 border-b border-white/10 shadow-lg"
  >
    <div class="container mx-auto flex justify-between items-center px-6 py-4">

      <!-- Logo -->
      <h1
  class="text-2xl font-extrabold bg-yellow-500 bg-clip-text text-transparent"
>
  My Web
</h1>

      <!-- Navigation -->
      <div class="flex items-center gap-6 text-white ">

        <router-link class="nav-link hover:text-yellow-300" to="/">
          Home
        </router-link>

        <router-link class="nav-link hover:text-yellow-300" to="/about">
          About
        </router-link>

        <router-link class="nav-link hover:text-yellow-300" to="/doma">
          Products
        </router-link>

        <router-link class="nav-link hover:text-yellow-300" to="/snoop_dogg">
          Contact
        </router-link>

        <!-- Login Button -->
        <button
          class="flex items-center gap-2 bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold hover:scale-105 hover:shadow-lg transition duration-300"
        >
          <LogIn :size="15" />
          Login
        </button>

      </div>
    </div>
  </nav>
</template>

<script setup>
import { LogIn } from "lucide-vue-next";
</script>
<!-- 
<style scoped>
.nav-link {
  position: relative;
  transition: 0.3s;
}

.nav-link:hover {
  color: #facc15;
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0%;
  height: 2px;
  background: #facc15;
  transition: 0.3s;
}

.nav-link:hover::after {
  width: 100%;
}

.router-link-active {
  color: #facc15;
  font-weight: bold;
}
</style> -->