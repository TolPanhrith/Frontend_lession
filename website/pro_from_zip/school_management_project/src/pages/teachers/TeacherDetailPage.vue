<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseAvatar from '@/components/ui/BaseAvatar.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useTeachersStore } from '@/stores/teachers'

const route = useRoute()
const router = useRouter()
const teachers = useTeachersStore()
const teacher = computed(() => teachers.profile(route.params.id))
</script>

<template>
  <PageHeader :title="teacher?.name || 'Teacher profile'" description="Assignments and weekly timetable.">
    <BaseButton variant="secondary" @click="router.push(`/teachers/${route.params.id}/edit`)">Edit teacher</BaseButton>
  </PageHeader>
  <div v-if="teacher" class="grid gap-8 lg:grid-cols-[300px_1fr]">
    <aside class="border-t border-border py-4 dark:border-dark-border">
      <BaseAvatar :name="teacher.name" size="lg" />
      <h2 class="mt-4 text-xl font-semibold">{{ teacher.name }}</h2>
      <p class="font-mono text-xs text-text-muted">{{ teacher.id }}</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <BaseBadge v-for="subject in teacher.subjects" :key="subject">{{ subject }}</BaseBadge>
      </div>
    </aside>
    <BaseTable :columns="[{ key: 'day', label: 'Day' }, { key: 'time', label: 'Time' }, { key: 'subject', label: 'Subject' }, { key: 'classId', label: 'Class' }]" :rows="teachers.schedule(teacher.name)" />
  </div>
</template>
