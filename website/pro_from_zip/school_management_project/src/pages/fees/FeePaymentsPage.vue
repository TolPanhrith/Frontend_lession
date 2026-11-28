<script setup>
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useFeesStore } from '@/stores/fees'
import { useStudentsStore } from '@/stores/students'

const fees = useFeesStore()
const students = useStudentsStore()
function name(id) {
  return students.profile(id)?.name || id
}
</script>

<template>
  <PageHeader title="Fee Payments" description="Track paid, pending, and overdue balances." />
  <BaseTable :columns="[{ key: 'id', label: 'Payment' }, { key: 'studentId', label: 'Student' }, { key: 'amount', label: 'Amount' }, { key: 'status', label: 'Status' }, { key: 'actions', label: 'Actions' }]" :rows="fees.payments">
    <template #studentId="{ row }">{{ name(row.studentId) }}</template>
    <template #status="{ row }"><BaseBadge :tone="row.status === 'Paid' ? 'success' : row.status === 'Pending' ? 'warning' : 'danger'">{{ row.status }}</BaseBadge></template>
    <template #actions="{ row }"><BaseButton v-if="row.status !== 'Paid'" variant="secondary" @click="fees.markPaid(row.id)">Mark paid</BaseButton></template>
  </BaseTable>
</template>
