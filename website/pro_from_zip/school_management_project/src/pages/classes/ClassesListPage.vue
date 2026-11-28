<script setup>
import { useRouter } from 'vue-router'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useClassesStore } from '@/stores/classes'

const router = useRouter()
const classesStore = useClassesStore()
</script>

<template>
  <PageHeader title="Classes" description="Grade sections with homeroom teacher and roster count." />
  <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
    <button v-for="schoolClass in classesStore.items" :key="schoolClass.id" class="rounded-md border border-border bg-surface p-4 text-left hover:bg-surface-muted dark:border-dark-border dark:bg-dark-surface dark:hover:bg-dark-muted" @click="router.push(`/classes/${schoolClass.id}`)">
      <p class="font-mono text-xs text-text-muted">{{ schoolClass.id }}</p>
      <h2 class="mt-2 text-xl font-semibold">{{ schoolClass.gradeSection }}</h2>
      <p class="mt-3 text-text-secondary dark:text-dark-secondary">{{ schoolClass.teacher }}</p>
      <p class="mt-1 text-sm">{{ schoolClass.studentCount }} students</p>
    </button>
  </div>
</template>
