<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseSkeleton from '@/components/ui/BaseSkeleton.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import SearchBar from '@/components/shared/SearchBar.vue'
import { useTeachersStore } from '@/stores/teachers'

const router = useRouter()
const teachers = useTeachersStore()
const search = ref('')
const rows = computed(() => teachers.items.filter((item) => `${item.name} ${item.subjects.join(' ')}`.toLowerCase().includes(search.value.toLowerCase())))
onMounted(() => teachers.fetch())
</script>

<template>
  <PageHeader title="Teachers" description="Faculty profiles, assignments, and status.">
    <BaseButton @click="router.push('/teachers/new')">Add teacher</BaseButton>
  </PageHeader>
  <SearchBar v-model="search" class="mb-4" placeholder="Search teachers" />
  <BaseSkeleton v-if="teachers.loading" />
  <BaseTable v-else :columns="[{ key: 'id', label: 'ID' }, { key: 'name', label: 'Name' }, { key: 'subjects', label: 'Subjects' }, { key: 'classes', label: 'Classes Assigned' }, { key: 'status', label: 'Status' }, { key: 'actions', label: 'Actions' }]" :rows="rows">
    <template #subjects="{ row }">{{ row.subjects.join(', ') }}</template>
    <template #classes="{ row }">{{ row.classes.join(', ') }}</template>
    <template #status="{ row }"><BaseBadge :tone="row.status === 'Active' ? 'success' : 'warning'">{{ row.status }}</BaseBadge></template>
    <template #actions="{ row }"><BaseButton variant="secondary" @click="router.push(`/teachers/${row.id}`)">View</BaseButton></template>
  </BaseTable>
</template>
