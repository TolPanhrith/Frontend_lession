<template>
  <div class="bg-gray-600 p-4">
    <h1 class="text-3xl text-blue-400 font-bold">
      User List
    </h1>
  </div>

  <!-- cards -->
  <div class="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
    
    <div
      v-for="(user, index) in Users"
      :key="index"
      class="bg-white shadow-lg rounded-xl p-4"
    >
      <img
        class="rounded-lg w-full h-52 object-cover"
        :src="user.image"
        :alt="user.name"
      />

      <h1 class="mt-3 text-xl font-semibold text-center">
        {{ user.name }}
      </h1>

      <p class="text-gray-600 text-center mb-4">
        {{ user.role }}
      </p>

      <RouterLink
        :to="'/users/' + user.id"
        class="bg-blue-700 text-white hover:bg-amber-800 px-4 py-2 rounded inline-block"
      >
        View Detail
      </RouterLink>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const Users = ref([
  {
    id: 1,
    name: "Tol Panharith",
    role: "Frontend",
    image:
      "https://i1-c.pinimg.com/736x/4e/b3/99/4eb399d911b0c60eaa28a3188e12e573.jpg",
  },
  {
    id: 2,
    name: "William",
    role: "UX/UI",
    image:
      "https://i1-c.pinimg.com/736x/5b/da/f5/5bdaf59776da87667b3993302c69653c.jpg",
  },
  {
    id: 3,
    name: "Rith",
    role: "Backend",
    image:
      "https://i1-c.pinimg.com/736x/5b/da/f5/5bdaf59776da87667b3993302c69653c.jpg",
  },
])
</script>

<style scoped>
</style>