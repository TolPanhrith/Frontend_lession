<script setup>
import { reactive, ref } from 'vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useAnnouncementsStore } from '@/stores/announcements'

const store = useAnnouncementsStore()
const open = ref(false)
const form = reactive({ title: '', audience: 'All', body: '', pinned: false })
function edit(item = {}) {
  Object.assign(form, { title: '', audience: 'All', body: '', pinned: false }, item)
  open.value = true
}
function save() {
  store.save(form)
  open.value = false
}
</script>

<template>
  <PageHeader title="Announcements" description="Pinned notices and audience-targeted updates.">
    <BaseButton @click="edit()">Add notice</BaseButton>
  </PageHeader>
  <div class="space-y-3 border-t border-border pt-4 dark:border-dark-border">
    <article v-for="notice in store.ordered" :key="notice.id" class="border-b border-border pb-4 dark:border-dark-border">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <h2 class="text-lg font-semibold">{{ notice.title }}</h2>
          <BaseBadge :tone="notice.pinned ? 'accent' : 'muted'">{{ notice.audience }}</BaseBadge>
        </div>
        <div class="flex gap-2"><BaseButton variant="secondary" @click="edit(notice)">Edit</BaseButton><BaseButton variant="ghost" @click="store.remove(notice.id)">Delete</BaseButton></div>
      </div>
      <p class="mt-1 text-text-secondary dark:text-dark-secondary">{{ notice.body }}</p>
    </article>
  </div>
  <BaseModal :open="open" title="Announcement" @close="open = false">
    <form class="space-y-3" @submit.prevent="save">
      <BaseInput v-model="form.title" label="Title" />
      <BaseSelect v-model="form.audience" label="Audience" :options="['All', 'Teachers', 'Students', 'Parents']" />
      <BaseInput v-model="form.body" label="Message" />
      <label class="flex items-center gap-2"><input v-model="form.pinned" type="checkbox" /> Pin notice</label>
      <BaseButton type="submit">Save notice</BaseButton>
    </form>
  </BaseModal>
</template>
