import { defineStore } from 'pinia'
import { teachers, timetable } from '@/utils/mockData'

export const useTeachersStore = defineStore('teachers', {
  state: () => ({ items: [...teachers], loading: false }),
  actions: {
    async fetch() {
      this.loading = true
      await new Promise((resolve) => window.setTimeout(resolve, 600))
      this.loading = false
    },
    save(teacher) {
      const id = teacher.id || `TCH-${200 + this.items.length + 1}`
      const record = { ...teacher, id, subjects: teacher.subjects || [], classes: teacher.classes || [] }
      const existing = this.items.findIndex((item) => item.id === id)
      if (existing >= 0) this.items[existing] = record
      else this.items.unshift(record)
    },
    profile(id) {
      return this.items.find((item) => item.id === id)
    },
    schedule(name) {
      return timetable.filter((item) => item.teacher === name)
    },
  },
})
