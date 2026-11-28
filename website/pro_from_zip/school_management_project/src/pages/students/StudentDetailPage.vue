<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseAvatar from '@/components/ui/BaseAvatar.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useAttendanceStore } from '@/stores/attendance'
import { useStudentsStore } from '@/stores/students'

const route = useRoute()
const router = useRouter()
const students = useStudentsStore()
const attendance = useAttendanceStore()
const active = ref('Grades')
const student = computed(() => students.profile(route.params.id))
</script>

<template>
  <PageHeader :title="student?.name || 'Student profile'" description="Profile, grades, attendance, and fees.">
    <BaseButton variant="secondary" @click="router.push(`/students/${route.params.id}/edit`)">Edit profile</BaseButton>
  </PageHeader>
  <div v-if="student" class="grid gap-8 lg:grid-cols-[320px_1fr]">
    <aside class="border-t border-border py-4 dark:border-dark-border">
      <BaseAvatar :name="student.name" size="lg" />
      <h2 class="mt-4 text-xl font-semibold">{{ student.name }}</h2>
      <p class="font-mono text-xs text-text-muted">{{ student.id }}</p>
      <dl class="mt-5 space-y-3 text-sm">
        <div><dt class="text-text-secondary">Guardian</dt><dd>{{ student.guardian }} · {{ student.phone }}</dd></div>
        <div><dt class="text-text-secondary">Address</dt><dd>{{ student.address }}</dd></div>
        <div><dt class="text-text-secondary">Enrollment</dt><dd>{{ student.enrollmentDate }}</dd></div>
      </dl>
    </aside>
    <section>
      <div class="mb-4 flex gap-2 border-b border-border dark:border-dark-border">
        <button v-for="tab in ['Grades', 'Attendance', 'Fees']" :key="tab" class="border-b-[3px] px-3 py-2" :class="active === tab ? 'border-accent text-accent' : 'border-transparent text-text-secondary'" @click="active = tab">{{ tab }}</button>
      </div>
      <BaseTable v-if="active === 'Grades'" :columns="[{ key: 'subject', label: 'Subject' }, { key: 'exam', label: 'Exam' }, { key: 'score', label: 'Score' }, { key: 'comment', label: 'Comment' }]" :rows="students.relatedGrades(student.id)" />
      <BaseTable v-if="active === 'Attendance'" :columns="[{ key: 'date', label: 'Date' }, { key: 'status', label: 'Status' }]" :rows="attendance.records.filter((item) => item.studentId === student.id)">
        <template #status="{ row }"><BaseBadge :tone="row.status === 'Present' ? 'success' : row.status === 'Late' ? 'warning' : 'danger'">{{ row.status }}</BaseBadge></template>
      </BaseTable>
      <BaseTable v-if="active === 'Fees'" :columns="[{ key: 'id', label: 'Payment' }, { key: 'amount', label: 'Amount' }, { key: 'status', label: 'Status' }]" :rows="students.relatedPayments(student.id)" />
    </section>
  </div>
</template>
