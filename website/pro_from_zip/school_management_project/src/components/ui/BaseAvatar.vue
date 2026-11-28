<script setup>
defineProps({ name: { type: String, default: 'User' }, size: { type: String, default: 'md' } })
</script>

<template>
  <div
    class="grid shrink-0 place-items-center rounded-md bg-accent-light font-display font-semibold text-accent dark:bg-dark-muted dark:text-dark-accent"
    :class="{ 'h-8 w-8 text-xs': size === 'sm', 'h-10 w-10 text-sm': size === 'md', 'h-16 w-16 text-xl': size === 'lg' }"
  >
    {{ name.split(' ').map((part) => part[0]).join('').slice(0, 2) }}
  </div>
</template>
