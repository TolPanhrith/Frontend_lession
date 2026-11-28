<!-- ThemeToggle.vue -->
<template>
    <div class="">

        <!-- Toggle Button -->
        <button @click="toggleTheme" :class="theme === 'dark'
            ? 'bg-black text-white'
            : 'bg-gray-200 text-black'" class="relative w-44 h-20 rounded-full px-2 transition-all duration-500 shadow-lg">

            <!-- Circle -->
            <div :class="theme === 'dark'
                ? 'translate-x-24 bg-white text-black'
                : 'translate-x-0 bg-black text-white'"
                class="absolute top-2 left-2 w-15 h-15 rounded-full flex items-center justify-center text-3xl transition-all duration-500">
                {{ theme === 'dark' ? '🌙' : '☀️' }}
            </div>

            <!-- Text -->
            <span class="font-bold text-lg tracking-wide" :class="theme === 'dark' ? 'mr-20' : 'ml-20'">
                {{ theme === 'dark' ? 'NIGHT' : 'DAY' }}
            </span>

        </button>

    </div>
</template>

<script setup>
import { inject } from 'vue'

const theme = inject('theme')
const toggleTheme = inject('toggleTheme')
</script>