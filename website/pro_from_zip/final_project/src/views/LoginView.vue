<script setup>
import { reactive, ref } from 'vue'
import { LogIn } from 'lucide-vue-next'

const form = reactive({
  email: '',
  password: '',
})

const error = ref('')
const success = ref('')

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

const submitLogin = () => {
  error.value = ''
  success.value = ''

  if (!form.email || !form.password) {
    error.value = 'Please enter both email and password.'
    return
  }

  if (!isValidEmail(form.email)) {
    error.value = 'Please enter a valid email address.'
    return
  }

  success.value = 'Login form submitted successfully.'
  form.email = ''
  form.password = ''
}
</script>

<template>
  <main class="bg-slate-50">
    <section class="container mx-auto flex min-h-[70vh] items-center justify-center px-5 py-12">
      <form class="w-full max-w-md rounded-lg bg-white p-6 shadow-sm" @submit.prevent="submitLogin">
        <div class="mb-6 flex items-center gap-3">
          <span class="rounded-lg bg-black p-3 text-yellow-400">
            <LogIn :size="24" />
          </span>
          <div>
            <h1 class="text-3xl font-bold text-slate-950">Login</h1>
            <p class="text-slate-600">Enter your account details.</p>
          </div>
        </div>

        <p v-if="error" class="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {{ error }}
        </p>
        <p v-if="success" class="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
          {{ success }}
        </p>

        <label class="block">
          <span class="font-semibold text-slate-700">Email address</span>
          <input
            v-model="form.email"
            type="email"
            class="mt-2 h-12 w-full rounded-lg border border-slate-200 px-4 text-slate-800 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
            placeholder="you@example.com"
          />
        </label>

        <label class="mt-4 block">
          <span class="font-semibold text-slate-700">Password</span>
          <input
            v-model="form.password"
            type="password"
            class="mt-2 h-12 w-full rounded-lg border border-slate-200 px-4 text-slate-800 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
            placeholder="Your password"
          />
        </label>

        <button class="mt-6 h-12 w-full rounded-lg bg-yellow-400 font-bold text-black transition hover:bg-yellow-500">
          Login
        </button>
      </form>
    </section>
  </main>
</template>
