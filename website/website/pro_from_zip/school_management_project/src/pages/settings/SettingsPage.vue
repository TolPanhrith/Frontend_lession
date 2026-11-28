<script setup>
import { reactive, ref } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'

const auth = useAuthStore()
const ui = useUiStore()
const preview = ref('')
const school = reactive({ name: 'Northbridge School', address: 'Riverside District, Phnom Penh', year: '2026-2027' })
const account = reactive({ name: auth.user?.name || '', password: '' })
function upload(event) {
  const file = event.target.files?.[0]
  if (!file) return
  preview.value = URL.createObjectURL(file)
}
</script>

<template>
  <PageHeader title="Settings" description="School profile, academic year, and account preferences.">
    <BaseButton @click="ui.toast({ message: 'Settings saved' })">Save settings</BaseButton>
  </PageHeader>
  <div class="grid gap-8 lg:grid-cols-3">
    <section class="space-y-4 border-t border-border pt-4 dark:border-dark-border">
      <h2 class="text-xl font-semibold">School Profile</h2>
      <BaseInput v-model="school.name" label="School name" />
      <BaseInput v-model="school.address" label="Address" />
      <input type="file" accept="image/*" @change="upload" />
      <img v-if="preview" :src="preview" alt="Logo preview" class="h-20 w-20 rounded-md object-cover" />
    </section>
    <section class="space-y-4 border-t border-border pt-4 dark:border-dark-border">
      <h2 class="text-xl font-semibold">Academic Year</h2>
      <BaseInput v-model="school.year" label="Current year" />
    </section>
    <section class="space-y-4 border-t border-border pt-4 dark:border-dark-border">
      <h2 class="text-xl font-semibold">Account</h2>
      <BaseInput v-model="account.name" label="Display name" />
      <BaseInput v-model="account.password" label="New password" type="password" />
    </section>
  </div>
</template>
