<script setup>
defineProps({ tone: { type: String, default: 'accent' } })
</script>

<template>
  <span
    class="inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium"
    :class="{
      'bg-accent-light text-accent dark:bg-dark-muted dark:text-dark-accent': tone === 'accent',
      'bg-success/10 text-success': tone === 'success',
      'bg-warning/10 text-warning': tone === 'warning',
      'bg-danger/10 text-danger': tone === 'danger',
      'bg-surface-muted text-text-secondary dark:bg-dark-muted dark:text-dark-secondary': tone === 'muted',
    }"
  >
    <slot />
  </span>
</template>
