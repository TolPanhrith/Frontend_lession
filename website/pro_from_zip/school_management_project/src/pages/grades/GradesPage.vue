<script setup>
import { computed, ref } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useGradesStore } from '@/stores/grades'
import { useStudentsStore } from '@/stores/students'
import { useUiStore } from '@/stores/ui'

const grades = useGradesStore()
const students = useStudentsStore()
const ui = useUiStore()
const classId = ref('CLS-7A')
const subject = ref('Mathematics')
const exam = ref('Midterm')
const rows = computed(() => students.items.filter((item) => item.classId === classId.value))
function score(id) {
  return grades.items.find((item) => item.studentId === id && item.subject === subject.value)?.score || 0
}
</script>

<template>
  <PageHeader title="Grades" description="Editable scores with automatic letter grades.">
    <BaseButton @click="ui.toast({ message: 'Grades saved' })">Save grades</BaseButton>
  </PageHeader>
  <div class="mb-4 grid gap-3 md:grid-cols-3">
    <BaseSelect v-model="classId" label="Class" :options="['CLS-7A', 'CLS-8B', 'CLS-9A']" />
    <BaseSelect v-model="subject" label="Subject" :options="['Mathematics', 'Science', 'English', 'History']" />
    <BaseInput v-model="exam" label="Exam" />
  </div>
  <BaseTable :columns="[{ key: 'name', label: 'Student' }, { key: 'score', label: 'Score' }, { key: 'grade', label: 'Grade' }]" :rows="rows">
    <template #score="{ row }"><input class="w-24 rounded-md border border-border bg-surface px-2 py-1 dark:border-dark-border dark:bg-dark-surface" type="number" min="0" max="100" :value="score(row.id)" @input="grades.updateScore(row.id, $event.target.value, subject, exam)" /></template>
    <template #grade="{ row }">{{ grades.gradeLetter(score(row.id)) }}</template>
  </BaseTable>
</template>
