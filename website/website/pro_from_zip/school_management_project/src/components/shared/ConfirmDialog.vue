<script setup>
import { useUiStore } from '@/stores/ui'
import BaseButton from '@/components/ui/BaseButton.vue'

const ui = useUiStore()

function confirm() {
  ui.confirm?.onConfirm?.()
  ui.closeConfirm()
}
</script>

<template>
  <Teleport to="body">
    <div v-if="ui.confirm" class="fixed inset-0 z-50 grid place-items-center bg-text-primary/30 p-4">
      <section class="max-w-sm rounded-md border border-border bg-surface p-5 dark:border-dark-border dark:bg-dark-surface">
        <h2 class="text-xl font-semibold">{{ ui.confirm.title || 'Confirm action' }}</h2>
        <p class="mt-2 text-text-secondary dark:text-dark-secondary">{{ ui.confirm.message }}</p>
        <div class="mt-5 flex justify-end gap-2">
          <BaseButton variant="secondary" @click="ui.closeConfirm()">Cancel</BaseButton>
          <BaseButton variant="danger" @click="confirm">Delete</BaseButton>
        </div>
      </section>
    </div>
  </Teleport>
</template>
