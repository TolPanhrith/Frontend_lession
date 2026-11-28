import { defineStore } from 'pinia'
import { attendance } from '@/utils/mockData'

export const useAttendanceStore = defineStore('attendance', {
  state: () => ({ records: [...attendance] }),
  actions: {
    mark(record) {
      const index = this.records.findIndex(
        (item) => item.studentId === record.studentId && item.date === record.date,
      )
      if (index >= 0) this.records[index] = record
      else this.records.push(record)
    },
    summary(classId) {
      return this.records.filter((item) => !classId || item.classId === classId)
    },
  },
})
