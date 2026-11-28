import { defineStore } from 'pinia'
import { fees, payments } from '@/utils/mockData'

export const useFeesStore = defineStore('fees', {
  state: () => ({ structures: [...fees], payments: [...payments] }),
  actions: {
    updateFee(id, amount) {
      const fee = this.structures.find((item) => item.id === id)
      if (fee) fee.amount = Number(amount)
    },
    markPaid(id) {
      const payment = this.payments.find((item) => item.id === id)
      if (payment) payment.status = 'Paid'
    },
  },
})
