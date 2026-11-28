<script setup>
import BaseTable from '@/components/ui/BaseTable.vue'
import StatCard from '@/components/shared/StatCard.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import { useAnnouncementsStore } from '@/stores/announcements'
import { classes, students, teachers, timetable } from '@/utils/mockData'

const announcements = useAnnouncementsStore()
const activity = [
  { time: '08:12', event: 'Ava Johnson marked present in Grade 7 A' },
  { time: '09:05', event: 'Science fair announcement pinned' },
  { time: '10:20', event: 'Tuition payment received for STU-1001' },
]
</script>

<template>
  <PageHeader title="Dashboard" description="A calm overview of daily school operations." />
  <div class="grid gap-6 md:grid-cols-4">
    <StatCard label="Total Students" :value="students.length" detail="+8 this term" />
    <StatCard label="Total Teachers" :value="teachers.length" detail="4 active departments" />
    <StatCard label="Classes" :value="classes.length" detail="Grades 7 to 10" />
    <StatCard label="Fees Collected" value="$8,420" detail="72 percent collected" />
  </div>

  <div class="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
    <section>
      <h2 class="mb-3 text-xl font-semibold">Today's Schedule</h2>
      <BaseTable :columns="[{ key: 'time', label: 'Time' }, { key: 'subject', label: 'Subject' }, { key: 'teacher', label: 'Teacher' }, { key: 'classId', label: 'Class' }]" :rows="timetable.slice(0, 5)" />
    </section>
    <section class="space-y-8">
      <div>
        <h2 class="mb-3 text-xl font-semibold">Recent Activity</h2>
        <ol class="border-t border-border dark:border-dark-border">
          <li v-for="item in activity" :key="item.time" class="flex gap-3 border-b border-border py-3 dark:border-dark-border">
            <span class="font-mono text-xs text-text-muted">{{ item.time }}</span>
            <span>{{ item.event }}</span>
          </li>
        </ol>
      </div>
      <div>
        <h2 class="mb-3 text-xl font-semibold">Announcements</h2>
        <div class="space-y-3 border-t border-border pt-3 dark:border-dark-border">
          <article v-for="notice in announcements.ordered.slice(0, 3)" :key="notice.id">
            <div class="mb-1 flex items-center gap-2">
              <h3 class="font-medium">{{ notice.title }}</h3>
              <BaseBadge :tone="notice.pinned ? 'accent' : 'muted'">{{ notice.audience }}</BaseBadge>
            </div>
            <p class="text-sm text-text-secondary dark:text-dark-secondary">{{ notice.body }}</p>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
