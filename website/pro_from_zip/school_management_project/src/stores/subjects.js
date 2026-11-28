import { defineStore } from 'pinia'
import { subjects } from '@/utils/mockData'

export const useSubjectsStore = defineStore('subjects', {
  state: () => ({ items: [...subjects] }),
  actions: {
    save(subject) {
      const id = subject.id || `SUB-${String(this.items.length + 1).padStart(2, '0')}`
      const existing = this.items.findIndex((item) => item.id === id)
      if (existing >= 0) this.items[existing] = { ...subject, id }
      else this.items.unshift({ ...subject, id })
    },
    remove(id) {
      this.items = this.items.filter((item) => item.id !== id)
    },
  },
})
