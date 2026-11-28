import { defineStore } from 'pinia'
import { classes, students } from '@/utils/mockData'

export const useClassesStore = defineStore('classes', {
  state: () => ({ items: classes.map((item) => ({ ...item, gradeSection: `${item.grade} ${item.section}` })) }),
  actions: {
    roster(id) {
      return students.filter((student) => student.classId === id)
    },
    byId(id) {
      return this.items.find((item) => item.id === id)
    },
  },
})
