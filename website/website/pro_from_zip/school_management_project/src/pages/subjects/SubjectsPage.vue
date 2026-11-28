<script setup>
import { reactive, ref } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useSubjectsStore } from '@/stores/subjects'
import { useUiStore } from '@/stores/ui'

const subjects = useSubjectsStore()
const ui = useUiStore()
const open = ref(false)
const form = reactive({ id: '', name: '', classId: '', teacher: '' })

function edit(row = {}) {
  Object.assign(form, { id: '', name: '', classId: '', teacher: '' }, row)
  open.value = true
}
function save() {
  subjects.save(form)
  ui.toast({ message: 'Subject saved' })
  open.value = false
}
</script>

<template>
  <PageHeader title="Subjects" description="Subjects, assigned classes, and teachers.">
    <BaseButton @click="edit()">Add subject</BaseButton>
  </PageHeader>
  <BaseTable :columns="[{ key: 'id', label: 'ID' }, { key: 'name', label: 'Subject' }, { key: 'classId', label: 'Class' }, { key: 'teacher', label: 'Teacher' }, { key: 'actions', label: 'Actions' }]" :rows="subjects.items">
    <template #actions="{ row }"><BaseButton variant="secondary" @click="edit(row)">Edit</BaseButton></template>
  </BaseTable>
  <BaseModal :open="open" title="Subject" @close="open = false">
    <form class="space-y-3" @submit.prevent="save">
      <BaseInput v-model="form.name" label="Name" />
      <BaseInput v-model="form.classId" label="Class ID" />
      <BaseInput v-model="form.teacher" label="Teacher" />
      <BaseButton type="submit">Save subject</BaseButton>
    </form>
  </BaseModal>
</template>
