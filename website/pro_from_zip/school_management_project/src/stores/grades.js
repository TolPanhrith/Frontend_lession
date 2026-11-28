import { defineStore } from 'pinia'
import { grades } from '@/utils/mockData'

export const useGradesStore = defineStore('grades', {
  state: () => ({ items: [...grades] }),
  actions: {
    gradeLetter(score) {
      if (score >= 90) return 'A'
      if (score >= 80) return 'B'
      if (score >= 70) return 'C'
      if (score >= 60) return 'D'
      return 'F'
    },
    updateScore(studentId, score, subject = 'Mathematics', exam = 'Midterm') {
      const record = this.items.find((item) => item.studentId === studentId && item.subject === subject)
      if (record) record.score = Number(score)
      else this.items.push({ studentId, subject, exam, score: Number(score), comment: '' })
    },
  },
})
