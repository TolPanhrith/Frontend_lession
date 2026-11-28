<script setup>
import StatCard from '@/components/shared/StatCard.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useAttendanceStore } from '@/stores/attendance'
import { useFeesStore } from '@/stores/fees'
import { students, teachers } from '@/utils/mockData'

const attendance = useAttendanceStore()
const fees = useFeesStore()
</script>

<template>
  <PageHeader title="Reports" description="High-level operational snapshots for leadership." />
  <div class="grid gap-6 md:grid-cols-4">
    <StatCard label="Active Students" :value="students.filter((item) => item.status === 'Active').length" detail="Currently enrolled" />
    <StatCard label="Teachers" :value="teachers.length" detail="Faculty records" />
    <StatCard label="Attendance Logs" :value="attendance.records.length" detail="This mock month" />
    <StatCard label="Open Payments" :value="fees.payments.filter((item) => item.status !== 'Paid').length" detail="Pending or overdue" />
  </div>
</template>
