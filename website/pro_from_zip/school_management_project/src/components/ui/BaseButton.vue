<script setup>
defineProps({
  variant: { type: String, default: 'primary' },
  type: { type: String, default: 'button' },
  disabled: Boolean,
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="focus-ring inline-flex h-9 items-center justify-center gap-2 rounded-md border px-3 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50"
    :class="{
      'border-accent bg-accent text-white hover:bg-accent-hover dark:border-dark-accent dark:bg-dark-accent':
        variant === 'primary',
      'border-border bg-surface text-text-primary hover:bg-surface-muted dark:border-dark-border dark:bg-dark-surface dark:text-dark-primary dark:hover:bg-dark-muted':
        variant === 'secondary',
      'border-danger bg-danger text-white': variant === 'danger',
      'border-transparent bg-transparent text-text-secondary hover:bg-surface-muted dark:text-dark-secondary dark:hover:bg-dark-muted':
        variant === 'ghost',
    }"
  >
    <slot />
  </button>
</template>
