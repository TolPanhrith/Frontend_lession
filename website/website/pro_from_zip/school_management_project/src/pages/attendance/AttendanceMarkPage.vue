<script setup>
import { computed, ref } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useAttendanceStore } from '@/stores/attendance'
import { useStudentsStore } from '@/stores/students'
import { useUiStore } from '@/stores/ui'

const attendance = useAttendanceStore()
const students = useStudentsStore()
const ui = useUiStore()
const classId = ref('CLS-7A')
const date = ref('2026-06-15')
const rows = computed(() => students.items.filter((item) => item.classId === classId.value))

function statusFor(id) {
  return attendance.records.find((item) => item.studentId === id && item.date === date.value)?.status || 'Present'
}
function mark(row, status) {
  attendance.mark({ studentId: row.id, classId: classId.value, date: date.value, status })
}
function save() {
  ui.toast({ message: 'Attendance saved' })
}
</script>

<template>
  <PageHeader title="Mark Attendance" description="Select a class and date, then mark each student.">
    <BaseButton @click="save">Save attendance</BaseButton>
  </PageHeader>
  <div class="mb-4 grid gap-3 md:grid-cols-2">
    <BaseSelect v-model="classId" label="Class" :options="['CLS-7A', 'CLS-8B', 'CLS-9A', 'CLS-10C']" />
    <BaseInput v-model="date" label="Date" type="date" />
  </div>
  <BaseTable :columns="[{ key: 'id', label: 'ID' }, { key: 'name', label: 'Student' }, { key: 'status', label: 'Attendance' }]" :rows="rows">
    <template #status="{ row }">
      <div class="flex flex-wrap gap-3">
        <label v-for="option in ['Present', 'Absent', 'Late']" :key="option" class="flex items-center gap-1">
          <input type="radio" :name="row.id" :checked="statusFor(row.id) === option" @change="mark(row, option)" />
          {{ option }}
        </label>
      </div>
    </template>
  </BaseTable>
</template>
