import { defineStore } from 'pinia'
import { announcements } from '@/utils/mockData'

export const useAnnouncementsStore = defineStore('announcements', {
  state: () => ({ items: [...announcements] }),
  getters: {
    ordered: (state) => [...state.items].sort((a, b) => Number(b.pinned) - Number(a.pinned)),
  },
  actions: {
    save(item) {
      const id = item.id || Date.now()
      const existing = this.items.findIndex((notice) => notice.id === id)
      if (existing >= 0) this.items[existing] = { ...item, id }
      else this.items.unshift({ ...item, id })
    },
    remove(id) {
      this.items = this.items.filter((item) => item.id !== id)
    },
  },
})
