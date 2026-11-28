<script setup>
defineProps({ label: String, value: [String, Number], detail: String })
</script>

<template>
  <section class="border-t border-border py-4 dark:border-dark-border">
    <p class="text-xs font-medium uppercase tracking-wide text-text-secondary dark:text-dark-secondary">{{ label }}</p>
    <strong class="mt-2 block font-display text-2xl font-semibold">{{ value }}</strong>
    <p class="mt-1 text-sm text-text-secondary dark:text-dark-secondary">{{ detail }}</p>
  </section>
</template>
