<script setup>
defineProps({ title: String, message: String })
</script>

<template>
  <div class="grid place-items-center border-t border-border py-12 text-center dark:border-dark-border">
    <div>
      <div class="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-md bg-accent-light font-display text-accent dark:bg-dark-muted dark:text-dark-accent">
        +
      </div>
      <h3 class="text-base font-semibold">{{ title }}</h3>
      <p class="mt-1 text-sm text-text-secondary dark:text-dark-secondary">{{ message }}</p>
      <div class="mt-4"><slot /></div>
    </div>
  </div>
</template>
