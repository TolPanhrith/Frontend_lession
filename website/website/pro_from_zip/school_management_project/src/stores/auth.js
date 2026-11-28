import { defineStore } from 'pinia'
import { useUiStore } from './ui'

const users = {
  admin: { id: 1, name: 'Ari Morgan', role: 'admin', email: 'admin@school.test' },
  teacher: { id: 2, name: 'Maya Chen', role: 'teacher', email: 'teacher@school.test' },
  student: { id: 3, name: 'Ava Johnson', role: 'student', email: 'student@school.test' },
  parent: { id: 4, name: 'Mia Johnson', role: 'parent', email: 'parent@school.test' },
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('school-user') || 'null'),
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.user),
    role: (state) => state.user?.role,
  },
  actions: {
    login({ email, password, role }) {
      if (!email || !password) return false
      this.user = users[role] || users.admin
      localStorage.setItem('school-user', JSON.stringify(this.user))
      useUiStore().toast({ message: `Welcome back, ${this.user.name}` })
      return true
    },
    logout() {
      this.user = null
      localStorage.removeItem('school-user')
    },
  },
})
