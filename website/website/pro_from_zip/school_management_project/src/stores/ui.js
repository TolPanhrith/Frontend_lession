import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', {
  state: () => ({
    sidebarCollapsed: false,
    darkMode: localStorage.getItem('school-dark-mode') === 'true',
    toasts: [],
    confirm: null,
  }),
  actions: {
    initializeTheme() {
      document.documentElement.classList.toggle('dark', this.darkMode)
    },
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    },
    toggleDarkMode() {
      this.darkMode = !this.darkMode
      localStorage.setItem('school-dark-mode', String(this.darkMode))
      this.initializeTheme()
    },
    toast({ message, type = 'success' }) {
      const id = Date.now()
      this.toasts.push({ id, message, type })
      window.setTimeout(() => this.dismissToast(id), 3000)
    },
    dismissToast(id) {
      this.toasts = this.toasts.filter((toast) => toast.id !== id)
    },
    askConfirm(payload) {
      this.confirm = payload
    },
    closeConfirm() {
      this.confirm = null
    },
  },
})
