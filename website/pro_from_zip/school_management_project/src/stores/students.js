import { defineStore } from 'pinia'
import { classes, grades, payments, students } from '@/utils/mockData'

export const useStudentsStore = defineStore('students', {
  state: () => ({ items: [...students], loading: false }),
  getters: {
    withClass: (state) =>
      state.items.map((student) => {
        const schoolClass = classes.find((item) => item.id === student.classId)
        return {
          ...student,
          className: schoolClass ? `${schoolClass.grade} ${schoolClass.section}` : 'Unassigned',
        }
      }),
  },
  actions: {
    async fetch() {
      this.loading = true
      await new Promise((resolve) => window.setTimeout(resolve, 600))
      this.loading = false
    },
    save(student) {
      const id = student.id || `STU-${1000 + this.items.length + 1}`
      const existing = this.items.findIndex((item) => item.id === id)
      const record = { ...student, id, status: student.status || 'Active' }
      if (existing >= 0) this.items[existing] = record
      else this.items.unshift(record)
    },
    remove(id) {
      this.items = this.items.filter((item) => item.id !== id)
    },
    profile(id) {
      return this.items.find((item) => item.id === id)
    },
    relatedGrades(id) {
      return grades.filter((grade) => grade.studentId === id)
    },
    relatedPayments(id) {
      return payments.filter((payment) => payment.studentId === id)
    },
  },
})
