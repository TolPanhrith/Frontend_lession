<!-- App.vue -->
<template >
  <div :class="theme === 'dark'
    ? 'bg-gray-900'
    : 'bg-white'" class="min-h-screen flex justify-center items-center transition-all duration-500">
    <dark_light />
  </div>
</template>

<script setup>
import dark_light from './components/dark_light.vue'
import { provide, ref } from 'vue'

const theme = ref('light')

const toggleTheme = () => {
  theme.value = theme.value === 'light'
    ? 'dark'
    : 'light'
}

provide('theme', theme)
provide('toggleTheme', toggleTheme)
</script>