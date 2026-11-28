<template>
  <div
    :class="theme === 'dark'
      ? 'bg-gray-800 text-white'
      : 'bg-white text-black'"
    class="border text-center rounded-sm mt-3 p-4"
  >
    
    <h1 class="text-2xl font-bold">Dark and Light</h1>
    <h1 class="text-2xl ">
      {{ theme === 'light' ? 'Mode : Light ' : 'Mode : Dark' }}
    </h1>
    <h1>{{ user }}</h1>
    <h1>{{ role }}</h1>
    <button
      @click="toggleTheme"
      class="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-800 mt-5"
    >
      Switch
    </button>
  </div>
</template>

<script setup>
import { inject } from 'vue'

// inject
const user =inject('user')
const role =inject('role')
const theme = inject('theme')
const toggleTheme = inject('toggleTheme')
</script>