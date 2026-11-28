<script setup>
import { computed, ref } from 'vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useGradesStore } from '@/stores/grades'
import { useStudentsStore } from '@/stores/students'

const students = useStudentsStore()
const grades = useGradesStore()
const studentId = ref(students.items[0]?.id)
const student = computed(() => students.profile(studentId.value))
const rows = computed(() => grades.items.filter((item) => item.studentId === studentId.value))
</script>

<template>
  <PageHeader title="Report Card" description="Print-friendly per-student report.">
    <BaseSelect v-model="studentId" :options="students.items.map((item) => ({ label: item.name, value: item.id }))" />
  </PageHeader>
  <section class="bg-surface p-6 print:bg-white dark:bg-dark-surface">
    <h2 class="text-2xl font-semibold">{{ student?.name }}</h2>
    <p class="font-mono text-xs text-text-muted">{{ student?.id }}</p>
    <BaseTable class="mt-6" :columns="[{ key: 'subject', label: 'Subject' }, { key: 'score', label: 'Score' }, { key: 'grade', label: 'Grade' }, { key: 'comment', label: 'Teacher Comment' }]" :rows="rows">
      <template #grade="{ row }">{{ grades.gradeLetter(row.score) }}</template>
      <template #comment="{ row }"><input v-model="row.comment" class="w-full rounded-md border border-border bg-transparent px-2 py-1 dark:border-dark-border" /></template>
    </BaseTable>
  </section>
</template>
