import { defineStore } from 'pinia'
import { events } from '@/utils/mockData'

export const useEventsStore = defineStore('events', {
  state: () => ({ items: [...events] }),
  actions: {
    add(event) {
      this.items.push({ id: Date.now(), ...event })
    },
  },
})
