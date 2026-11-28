<script setup>
import BaseButton from './BaseButton.vue'

defineProps({ open: Boolean, title: String })
defineEmits(['close'])
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 grid place-items-center bg-text-primary/30 p-4">
      <section class="w-full max-w-lg rounded-md border border-border bg-surface p-5 shadow-subtle dark:border-dark-border dark:bg-dark-surface">
        <header class="mb-4 flex items-center justify-between gap-4">
          <h2 class="text-xl font-semibold">{{ title }}</h2>
          <BaseButton variant="ghost" @click="$emit('close')">Close</BaseButton>
        </header>
        <slot />
      </section>
    </div>
  </Teleport>
</template>
