<script setup>
import { computed, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useClassesStore } from '@/stores/classes'
import { useStudentsStore } from '@/stores/students'
import { useUiStore } from '@/stores/ui'

const route = useRoute()
const router = useRouter()
const classesStore = useClassesStore()
const students = useStudentsStore()
const ui = useUiStore()
const existing = students.profile(route.params.id)
const form = reactive({ name: '', dob: '', gender: 'Female', classId: 'CLS-7A', guardian: '', phone: '', address: '', enrollmentDate: '2026-06-15', ...existing })
const errors = reactive({})
const classOptions = computed(() => classesStore.items.map((item) => ({ label: item.gradeSection, value: item.id })))

function submit() {
  errors.name = form.name ? '' : 'Name is required.'
  errors.guardian = form.guardian ? '' : 'Guardian is required.'
  errors.phone = form.phone ? '' : 'Phone is required.'
  if (errors.name || errors.guardian || errors.phone) return
  students.save(form)
  ui.toast({ message: 'Student saved' })
  router.push('/students')
}
</script>

<template>
  <PageHeader :title="existing ? 'Edit Student' : 'Add Student'" description="Capture enrollment and guardian details." />
  <form class="grid gap-4 md:grid-cols-2" @submit.prevent="submit">
    <BaseInput v-model="form.name" label="Name" :error="errors.name" />
    <BaseInput v-model="form.dob" label="Date of birth" type="date" />
    <BaseSelect v-model="form.gender" label="Gender" :options="['Female', 'Male', 'Other']" />
    <BaseSelect v-model="form.classId" label="Class" :options="classOptions" />
    <BaseInput v-model="form.guardian" label="Guardian name" :error="errors.guardian" />
    <BaseInput v-model="form.phone" label="Guardian phone" :error="errors.phone" />
    <BaseInput v-model="form.address" label="Address" />
    <BaseInput v-model="form.enrollmentDate" label="Enrollment date" type="date" />
    <div class="md:col-span-2 flex justify-end gap-2">
      <BaseButton variant="secondary" @click="router.back()">Cancel</BaseButton>
      <BaseButton type="submit">Save student</BaseButton>
    </div>
  </form>
</template>
