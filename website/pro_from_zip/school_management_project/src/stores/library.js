import { defineStore } from 'pinia'
import { books } from '@/utils/mockData'

export const useLibraryStore = defineStore('library', {
  state: () => ({ books: [...books], issues: [] }),
  actions: {
    issue(payload) {
      this.issues.push({ id: Date.now(), ...payload, returned: false })
      const book = this.books.find((item) => item.id === payload.bookId)
      if (book && book.available > 0) book.available -= 1
    },
    returnBook(id) {
      const issue = this.issues.find((item) => item.id === id)
      if (issue) issue.returned = true
    },
  },
})
