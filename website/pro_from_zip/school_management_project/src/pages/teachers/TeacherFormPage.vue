<script setup>
import { reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useTeachersStore } from '@/stores/teachers'
import { useUiStore } from '@/stores/ui'

const route = useRoute()
const router = useRouter()
const teachers = useTeachersStore()
const ui = useUiStore()
const existing = teachers.profile(route.params.id)
const form = reactive({ name: '', subjectsText: '', classesText: '', status: 'Active', ...existing })
const errors = reactive({})

function submit() {
  errors.name = form.name ? '' : 'Name is required.'
  if (errors.name) return
  teachers.save({ ...form, subjects: String(form.subjectsText || form.subjects || '').split(',').map((s) => s.trim()).filter(Boolean), classes: String(form.classesText || form.classes || '').split(',').map((s) => s.trim()).filter(Boolean) })
  ui.toast({ message: 'Teacher saved' })
  router.push('/teachers')
}
</script>

<template>
  <PageHeader :title="existing ? 'Edit Teacher' : 'Add Teacher'" description="Create or update faculty records." />
  <form class="grid gap-4 md:grid-cols-2" @submit.prevent="submit">
    <BaseInput v-model="form.name" label="Name" :error="errors.name" />
    <BaseSelect v-model="form.status" label="Status" :options="['Active', 'On leave']" />
    <BaseInput v-model="form.subjectsText" label="Subjects" placeholder="Mathematics, Science" />
    <BaseInput v-model="form.classesText" label="Classes" placeholder="CLS-7A, CLS-8B" />
    <div class="md:col-span-2 flex justify-end gap-2">
      <BaseButton variant="secondary" @click="router.back()">Cancel</BaseButton>
      <BaseButton type="submit">Save teacher</BaseButton>
    </div>
  </form>
</template>
