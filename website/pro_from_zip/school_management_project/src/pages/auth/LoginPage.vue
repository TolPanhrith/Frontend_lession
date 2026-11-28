<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()
const form = reactive({ email: 'admin@school.test', password: 'password', role: 'admin' })
const errors = reactive({})

function submit() {
  errors.email = form.email ? '' : 'Email is required.'
  errors.password = form.password ? '' : 'Password is required.'
  if (errors.email || errors.password) return
  auth.login(form)
  router.push('/dashboard')
}
</script>

<template>
  <main class="grid min-h-screen place-items-center bg-background px-4 dark:bg-dark-background">
    <section class="w-full max-w-md border-t-[3px] border-accent bg-surface p-8 dark:border-dark-accent dark:bg-dark-surface">
      <h1 class="font-display text-[32px] font-semibold">School Desk</h1>
      <p class="mt-2 text-text-secondary dark:text-dark-secondary">Sign in to manage academics, attendance, fees, and school operations.</p>
      <form class="mt-8 space-y-4" @submit.prevent="submit">
        <BaseInput v-model="form.email" label="Email" type="email" :error="errors.email" />
        <BaseInput v-model="form.password" label="Password" type="password" :error="errors.password" />
        <BaseSelect v-model="form.role" label="Role" :options="['admin', 'teacher', 'student', 'parent']" />
        <BaseButton class="w-full" type="submit">Sign in</BaseButton>
      </form>
    </section>
  </main>
</template>
