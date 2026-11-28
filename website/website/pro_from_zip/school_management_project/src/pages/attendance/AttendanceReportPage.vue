<script setup>
import { computed, ref } from 'vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useAttendanceStore } from '@/stores/attendance'

const attendance = useAttendanceStore()
const classId = ref('')
const month = ref('2026-06')
const rows = computed(() => attendance.summary(classId.value).filter((item) => item.date.startsWith(month.value)))
const counts = computed(() => ['Present', 'Absent', 'Late'].map((status) => ({ status, count: rows.value.filter((item) => item.status === status).length })))
</script>

<template>
  <PageHeader title="Attendance Report" description="Monthly attendance summary with a simple SVG chart.">
    <BaseSelect v-model="classId" :options="[{ label: 'All classes', value: '' }, 'CLS-7A', 'CLS-8B', 'CLS-9A']" />
    <input v-model="month" type="month" class="rounded-md border border-border bg-surface px-3 dark:border-dark-border dark:bg-dark-surface" />
  </PageHeader>
  <svg viewBox="0 0 420 160" class="mb-6 h-44 w-full border-t border-border pt-4 dark:border-dark-border">
    <g v-for="(item, index) in counts" :key="item.status">
      <rect :x="40 + index * 120" :y="130 - item.count * 35" width="72" :height="item.count * 35" fill="#1B3A6B" />
      <text :x="76 + index * 120" y="150" text-anchor="middle" font-size="12" fill="currentColor">{{ item.status }}</text>
      <text :x="76 + index * 120" :y="122 - item.count * 35" text-anchor="middle" font-size="12" fill="currentColor">{{ item.count }}</text>
    </g>
  </svg>
  <BaseTable :columns="[{ key: 'studentId', label: 'Student' }, { key: 'date', label: 'Date' }, { key: 'status', label: 'Status' }]" :rows="rows">
    <template #status="{ row }"><BaseBadge :tone="row.status === 'Present' ? 'success' : row.status === 'Late' ? 'warning' : 'danger'">{{ row.status }}</BaseBadge></template>
  </BaseTable>
</template>
