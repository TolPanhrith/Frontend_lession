<template>

  <div
   
  >
    <ThemeToggle />
  </div>
</template>

<script setup>
import ThemeToggle from './components/ThemeToggle.vue'
import { provide, ref } from 'vue'

// state
const theme = ref('light')

// function
const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

// provider
provide('user','dara')
provide('role','Frontend')
provide('theme', theme)
provide('toggleTheme', toggleTheme)
</script>