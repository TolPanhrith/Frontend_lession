<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseEmptyState from '@/components/ui/BaseEmptyState.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseSkeleton from '@/components/ui/BaseSkeleton.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import SearchBar from '@/components/shared/SearchBar.vue'
import { useClassesStore } from '@/stores/classes'
import { useStudentsStore } from '@/stores/students'
import { useUiStore } from '@/stores/ui'

const router = useRouter()
const students = useStudentsStore()
const classesStore = useClassesStore()
const ui = useUiStore()
const search = ref('')
const classId = ref('')
const status = ref('')
const page = ref(1)
const perPage = 20

const filtered = computed(() =>
  students.withClass.filter((student) => {
    const text = `${student.name} ${student.id} ${student.guardian}`.toLowerCase()
    return (
      text.includes(search.value.toLowerCase()) &&
      (!classId.value || student.classId === classId.value) &&
      (!status.value || student.status === status.value)
    )
  }),
)
const paginated = computed(() => filtered.value.slice((page.value - 1) * perPage, page.value * perPage))
const classOptions = computed(() => [{ label: 'All classes', value: '' }, ...classesStore.items.map((item) => ({ label: item.gradeSection, value: item.id }))])

onMounted(() => students.fetch())

function remove(row) {
  ui.askConfirm({
    message: `Delete ${row.name}?`,
    onConfirm: () => {
      students.remove(row.id)
      ui.toast({ message: 'Student deleted', type: 'warning' })
    },
  })
}
</script>

<template>
  <PageHeader title="Students" description="Search, filter, and maintain enrollment records.">
    <BaseButton @click="router.push('/students/new')">Add student</BaseButton>
  </PageHeader>
  <div class="mb-4 grid gap-3 md:grid-cols-[1fr_180px_160px]">
    <SearchBar v-model="search" placeholder="Search by name, ID, guardian" />
    <BaseSelect v-model="classId" :options="classOptions" />
    <BaseSelect v-model="status" :options="[{ label: 'All status', value: '' }, 'Active', 'Inactive']" />
  </div>
  <BaseSkeleton v-if="students.loading" />
  <BaseEmptyState v-else-if="!paginated.length" title="No students" message="Try changing the search or add the first student.">
    <BaseButton @click="router.push('/students/new')">Add student</BaseButton>
  </BaseEmptyState>
  <BaseTable v-else :columns="[{ key: 'id', label: 'ID' }, { key: 'name', label: 'Name' }, { key: 'className', label: 'Class' }, { key: 'guardian', label: 'Guardian' }, { key: 'status', label: 'Status' }, { key: 'actions', label: 'Actions' }]" :rows="paginated">
    <template #id="{ row }"><span class="font-mono text-xs">{{ row.id }}</span></template>
    <template #status="{ row }"><BaseBadge :tone="row.status === 'Active' ? 'success' : 'muted'">{{ row.status }}</BaseBadge></template>
    <template #actions="{ row }">
      <div class="flex gap-2">
        <BaseButton variant="secondary" @click="router.push(`/students/${row.id}`)">View</BaseButton>
        <BaseButton variant="ghost" @click="router.push(`/students/${row.id}/edit`)">Edit</BaseButton>
        <BaseButton variant="ghost" @click="remove(row)">Delete</BaseButton>
      </div>
    </template>
  </BaseTable>
</template>
