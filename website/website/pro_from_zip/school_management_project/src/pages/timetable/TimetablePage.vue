<script setup>
import { computed, ref } from 'vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { timetable } from '@/utils/mockData'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const times = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00']
const mode = ref('Class')
const selected = ref('CLS-7A')
const filtered = computed(() => timetable.filter((item) => (mode.value === 'Class' ? item.classId === selected.value : item.teacher === selected.value)))
function cell(day, time) {
  return filtered.value.find((item) => item.day === day && item.time === time)
}
</script>

<template>
  <PageHeader title="Timetable" description="Weekly grid by class or teacher.">
    <BaseSelect v-model="mode" :options="['Class', 'Teacher']" />
    <BaseSelect v-model="selected" :options="mode === 'Class' ? ['CLS-7A', 'CLS-8B', 'CLS-9A', 'CLS-10C'] : ['Maya Chen', 'Noah Patel', 'Sokha Lim', 'Lina Torres']" />
  </PageHeader>
  <div class="overflow-x-auto border-t border-border dark:border-dark-border">
    <div class="grid min-w-[860px]" :style="{ gridTemplateColumns: `96px repeat(${days.length}, 1fr)` }">
      <div class="border-b border-border p-3 dark:border-dark-border"></div>
      <div v-for="day in days" :key="day" class="border-b border-border p-3 font-medium dark:border-dark-border">{{ day }}</div>
      <template v-for="time in times" :key="time">
        <div class="border-b border-border p-3 font-mono text-xs text-text-secondary dark:border-dark-border">{{ time }}</div>
        <div v-for="day in days" :key="`${day}-${time}`" class="min-h-20 border-b border-border p-2 dark:border-dark-border">
          <div v-if="cell(day, time)" class="rounded-md bg-accent-light p-2 text-sm text-accent dark:bg-dark-muted dark:text-dark-primary">
            <strong>{{ cell(day, time).subject }}</strong>
            <p>{{ cell(day, time).teacher }}</p>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
