<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseAvatar from '@/components/ui/BaseAvatar.vue'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const open = ref(false)

function logout() {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-border bg-background/95 px-4 py-3 dark:border-dark-border dark:bg-dark-background/95 md:px-8">
    <div class="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
      <div>
        <p class="text-xs text-text-secondary dark:text-dark-secondary">School Management</p>
        <h2 class="font-display text-xl font-semibold">{{ route.meta.title || 'Dashboard' }}</h2>
      </div>
      <div class="flex items-center gap-3">
        <button class="relative grid h-9 w-9 place-items-center rounded-md border border-border dark:border-dark-border">
          N
          <span class="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger"></span>
        </button>
        <div class="relative">
          <button class="flex items-center gap-2 rounded-md border border-border px-2 py-1 dark:border-dark-border" @click="open = !open">
            <BaseAvatar :name="auth.user?.name" size="sm" />
            <span class="hidden text-sm md:block">{{ auth.user?.name }}</span>
          </button>
          <div v-if="open" class="absolute right-0 mt-2 w-44 rounded-md border border-border bg-surface p-2 shadow-subtle dark:border-dark-border dark:bg-dark-surface">
            <RouterLink class="block rounded-sm px-3 py-2 text-sm hover:bg-surface-muted dark:hover:bg-dark-muted" to="/settings">Account settings</RouterLink>
            <button class="block w-full rounded-sm px-3 py-2 text-left text-sm hover:bg-surface-muted dark:hover:bg-dark-muted" @click="logout">Logout</button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
