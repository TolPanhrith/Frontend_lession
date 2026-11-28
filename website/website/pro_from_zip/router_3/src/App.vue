<template>
  <!-- Navbar -->
  <div class="bg-white shadow-lg px-6 py-4 flex items-center justify-between h-20">

    <!-- Logo -->
    <h1 class="text-2xl font-bold text-black-700">
      Products Shop
    </h1>

    <!-- Menu -->
    <div class="flex gap-6 ">

      <RouterLink
        to="/"
        class="text-gray-700 hover:text-blue-700 font-medium transition"
      >
        Home
      </RouterLink>

      <RouterLink
        to="/products"
        class="text-gray-700 hover:text-blue-700 font-medium transition"
      >
        Products
      </RouterLink>

      <RouterLink
        to="/about"
        class="text-gray-700 hover:text-blue-700 font-medium transition"
      >
        About
      </RouterLink>

      <RouterLink
        to="/contact"
        class="text-gray-700 hover:text-blue-700 font-medium transition"
      >
        Contact
      </RouterLink>

    </div>

  </div>

  <!-- Show Component -->
  <div class="p-6 bg-gray-100 min-h-screen">
    <RouterView />
  </div>
</template>

<script setup>
</script>

<style scoped>
</style>