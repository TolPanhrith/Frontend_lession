<script setup>
defineProps({ title: String, description: String })
</script>

<template>
  <header class="mb-6 flex flex-col gap-4 border-l-[3px] border-accent pl-4 dark:border-dark-accent md:flex-row md:items-end md:justify-between">
    <div>
      <h1 class="text-2xl font-semibold md:text-[32px]">{{ title }}</h1>
      <p v-if="description" class="mt-1 max-w-2xl text-text-secondary dark:text-dark-secondary">
        {{ description }}
      </p>
    </div>
    <div class="flex flex-wrap gap-2"><slot /></div>
  </header>
</template>
