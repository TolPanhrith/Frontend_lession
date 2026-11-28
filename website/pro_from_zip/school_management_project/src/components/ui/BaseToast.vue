<script setup>
import { useUiStore } from '@/stores/ui'

const ui = useUiStore()
</script>

<template>
  <div class="fixed bottom-4 right-4 z-50 flex w-[min(360px,calc(100vw-32px))] flex-col gap-2">
    <TransitionGroup name="fade">
      <button
        v-for="toast in ui.toasts"
        :key="toast.id"
        class="translate-x-0 rounded-md border bg-surface px-4 py-3 text-left shadow-subtle dark:border-dark-border dark:bg-dark-surface"
        :class="{
          'border-success': toast.type === 'success',
          'border-warning': toast.type === 'warning',
          'border-danger': toast.type === 'danger',
        }"
        @click="ui.dismissToast(toast.id)"
      >
        {{ toast.message }}
      </button>
    </TransitionGroup>
  </div>
</template>
