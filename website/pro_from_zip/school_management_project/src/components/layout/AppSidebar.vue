<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import BaseAvatar from '@/components/ui/BaseAvatar.vue'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const ui = useUiStore()

const groups = [
  {
    label: 'Core',
    links: [
      { to: '/dashboard', label: 'Dashboard', icon: 'D' },
      { to: '/students', label: 'Students', icon: 'S' },
      { to: '/teachers', label: 'Teachers', icon: 'T' },
      { to: '/classes', label: 'Classes', icon: 'C' },
      { to: '/subjects', label: 'Subjects', icon: 'B' },
    ],
  },
  {
    label: 'Academic',
    links: [
      { to: '/timetable', label: 'Timetable', icon: 'W' },
      { to: '/attendance/mark', label: 'Attendance', icon: 'A' },
      { to: '/grades', label: 'Grades', icon: 'G' },
      { to: '/announcements', label: 'Notices', icon: 'N' },
    ],
  },
  {
    label: 'Operations',
    links: [
      { to: '/fees/payments', label: 'Fees', icon: 'F' },
      { to: '/library', label: 'Library', icon: 'L' },
      { to: '/events', label: 'Events', icon: 'E' },
      { to: '/reports', label: 'Reports', icon: 'R' },
      { to: '/settings', label: 'Settings', icon: 'O' },
    ],
  },
]

const mobileLinks = computed(() => groups.flatMap((group) => group.links).slice(0, 5))

function logout() {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <aside
    class="fixed left-0 top-0 z-30 hidden h-screen border-r border-border bg-background transition-[width] duration-150 dark:border-dark-border dark:bg-dark-background md:flex md:flex-col"
    :class="ui.sidebarCollapsed ? 'w-16' : 'w-60'"
  >
    <div class="flex h-16 items-center justify-between border-b border-border px-3 dark:border-dark-border">
      <RouterLink to="/dashboard" class="flex min-w-0 items-center gap-2">
        <span class="grid h-9 w-9 place-items-center rounded-md bg-accent font-display font-semibold text-white dark:bg-dark-accent">SM</span>
        <span v-if="!ui.sidebarCollapsed" class="truncate font-display text-base font-semibold">School Desk</span>
      </RouterLink>
      <button class="focus-ring rounded-md px-2 py-1 text-text-secondary" @click="ui.toggleSidebar()">
        {{ ui.sidebarCollapsed ? '>' : '<' }}
      </button>
    </div>

    <nav class="flex-1 overflow-y-auto px-2 py-4">
      <div v-for="group in groups" :key="group.label" class="mb-5">
        <p v-if="!ui.sidebarCollapsed" class="mb-2 px-3 text-xs font-medium uppercase tracking-wide text-text-muted">
          {{ group.label }}
        </p>
        <RouterLink
          v-for="link in group.links"
          :key="link.to"
          :to="link.to"
          class="mb-1 flex h-10 items-center gap-3 rounded-sm border-l-[3px] px-3 text-sm text-text-secondary transition hover:bg-surface-muted dark:text-dark-secondary dark:hover:bg-dark-muted"
          :class="
            route.path.startsWith(link.to.split('/').slice(0, 2).join('/'))
              ? 'border-accent bg-accent-light text-accent dark:border-dark-accent dark:bg-dark-muted dark:text-dark-primary'
              : 'border-transparent'
          "
        >
          <span class="font-mono text-xs">{{ link.icon }}</span>
          <span v-if="!ui.sidebarCollapsed" class="truncate">{{ link.label }}</span>
        </RouterLink>
      </div>
    </nav>

    <div class="border-t border-border p-3 dark:border-dark-border">
      <button class="mb-3 w-full rounded-md border border-border px-3 py-2 text-left text-sm dark:border-dark-border" @click="ui.toggleDarkMode()">
        {{ ui.sidebarCollapsed ? (ui.darkMode ? 'L' : 'D') : ui.darkMode ? 'Light mode' : 'Dark mode' }}
      </button>
      <div class="flex items-center gap-3">
        <BaseAvatar :name="auth.user?.name" size="sm" />
        <div v-if="!ui.sidebarCollapsed" class="min-w-0 flex-1">
          <p class="truncate font-medium">{{ auth.user?.name }}</p>
          <p class="text-xs capitalize text-text-secondary dark:text-dark-secondary">{{ auth.user?.role }}</p>
        </div>
        <button v-if="!ui.sidebarCollapsed" class="text-xs text-text-secondary" @click="logout">Logout</button>
      </div>
    </div>
  </aside>

  <nav class="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-border bg-surface dark:border-dark-border dark:bg-dark-surface md:hidden">
    <RouterLink
      v-for="link in mobileLinks"
      :key="link.to"
      :to="link.to"
      class="grid h-14 place-items-center text-xs text-text-secondary"
      :class="{ 'border-t-[3px] border-accent text-accent': route.path.startsWith(link.to) }"
    >
      <span class="font-mono">{{ link.icon }}</span>
    </RouterLink>
  </nav>
</template>
