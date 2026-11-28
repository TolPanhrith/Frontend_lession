<script setup>
import { computed, reactive, ref } from 'vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useEventsStore } from '@/stores/events'

const store = useEventsStore()
const cursor = ref(new Date(2026, 5, 1))
const open = ref(false)
const form = reactive({ date: '', title: '', type: 'exam' })
const monthLabel = computed(() => cursor.value.toLocaleDateString('en', { month: 'long', year: 'numeric' }))
const days = computed(() => {
  const year = cursor.value.getFullYear()
  const month = cursor.value.getMonth()
  const first = new Date(year, month, 1).getDay()
  const count = new Date(year, month + 1, 0).getDate()
  return [...Array(first).fill(null), ...Array.from({ length: count }, (_, index) => new Date(year, month, index + 1))]
})
function iso(date) {
  if (!date) return ''
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
function eventsFor(date) {
  return store.items.filter((item) => item.date === iso(date))
}
function addFor(date) {
  Object.assign(form, { date: iso(date), title: '', type: 'exam' })
  open.value = true
}
function save() {
  store.add(form)
  open.value = false
}
</script>

<template>
  <PageHeader title="Events Calendar" :description="monthLabel" />
  <div class="grid gap-8 lg:grid-cols-[1fr_300px]">
    <section>
      <div class="mb-3 grid grid-cols-7 border-t border-border text-center text-xs uppercase text-text-secondary dark:border-dark-border">
        <div v-for="day in ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']" :key="day" class="py-2">{{ day }}</div>
      </div>
      <div class="grid grid-cols-7 border-l border-border dark:border-dark-border">
        <button v-for="(day, index) in days" :key="index" class="min-h-28 border-b border-r border-border p-2 text-left align-top dark:border-dark-border" :disabled="!day" @click="day && addFor(day)">
          <span v-if="day" class="font-mono text-xs">{{ day.getDate() }}</span>
          <div class="mt-2 space-y-1">
            <BaseBadge v-for="event in eventsFor(day)" :key="event.id" :tone="event.type === 'exam' ? 'danger' : event.type === 'holiday' ? 'warning' : 'accent'">{{ event.title }}</BaseBadge>
          </div>
        </button>
      </div>
    </section>
    <aside>
      <h2 class="mb-3 text-xl font-semibold">Event List</h2>
      <div class="space-y-3 border-t border-border pt-3 dark:border-dark-border">
        <article v-for="event in store.items" :key="event.id">
          <p class="font-medium">{{ event.title }}</p>
          <p class="text-sm text-text-secondary">{{ event.date }} · {{ event.type }}</p>
        </article>
      </div>
    </aside>
  </div>
  <BaseModal :open="open" title="Add event" @close="open = false">
    <form class="space-y-3" @submit.prevent="save">
      <BaseInput v-model="form.title" label="Title" />
      <BaseInput v-model="form.date" label="Date" type="date" />
      <BaseSelect v-model="form.type" label="Type" :options="['exam', 'holiday', 'activity']" />
      <BaseButton type="submit">Save event</BaseButton>
    </form>
  </BaseModal>
</template>
