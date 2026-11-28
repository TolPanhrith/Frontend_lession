<script setup>
import { reactive, ref } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useLibraryStore } from '@/stores/library'
import { useStudentsStore } from '@/stores/students'
import { useUiStore } from '@/stores/ui'

const library = useLibraryStore()
const students = useStudentsStore()
const ui = useUiStore()
const open = ref(false)
const form = reactive({ studentId: '', bookId: '', dueDate: '2026-06-30' })
function issue() {
  library.issue(form)
  ui.toast({ message: 'Book issued' })
  open.value = false
}
</script>

<template>
  <PageHeader title="Library" description="Catalog, issue workflow, and inline returns.">
    <BaseButton @click="open = true">Issue book</BaseButton>
  </PageHeader>
  <BaseTable :columns="[{ key: 'title', label: 'Title' }, { key: 'author', label: 'Author' }, { key: 'isbn', label: 'ISBN' }, { key: 'copies', label: 'Copies' }, { key: 'available', label: 'Available' }]" :rows="library.books" />
  <h2 class="mb-3 mt-8 text-xl font-semibold">Issued Books</h2>
  <BaseTable :columns="[{ key: 'studentId', label: 'Student' }, { key: 'bookId', label: 'Book' }, { key: 'dueDate', label: 'Due' }, { key: 'returned', label: 'Returned' }, { key: 'actions', label: 'Actions' }]" :rows="library.issues">
    <template #returned="{ row }">{{ row.returned ? 'Yes' : 'No' }}</template>
    <template #actions="{ row }"><BaseButton v-if="!row.returned" variant="secondary" @click="library.returnBook(row.id)">Return</BaseButton></template>
  </BaseTable>
  <BaseModal :open="open" title="Issue book" @close="open = false">
    <form class="space-y-3" @submit.prevent="issue">
      <BaseSelect v-model="form.studentId" label="Student" :options="students.items.map((item) => ({ label: item.name, value: item.id }))" />
      <BaseSelect v-model="form.bookId" label="Book" :options="library.books.map((item) => ({ label: item.title, value: item.id }))" />
      <BaseInput v-model="form.dueDate" label="Due date" type="date" />
      <BaseButton type="submit">Issue</BaseButton>
    </form>
  </BaseModal>
</template>
