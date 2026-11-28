<script setup>
defineProps({
  label: String,
  error: String,
  modelValue: [String, Number],
  options: { type: Array, default: () => [] },
})
defineEmits(['update:modelValue'])
</script>

<template>
  <label class="block">
    <span v-if="label" class="mb-1 block text-xs font-medium text-text-secondary dark:text-dark-secondary">
      {{ label }}
    </span>
    <select
      :value="modelValue"
      class="focus-ring h-10 w-full rounded-md border border-border bg-surface px-3 text-sm dark:border-dark-border dark:bg-dark-surface"
      @change="$emit('update:modelValue', $event.target.value)"
    >
      <option v-for="option in options" :key="option.value ?? option" :value="option.value ?? option">
        {{ option.label ?? option }}
      </option>
    </select>
    <span v-if="error" class="mt-1 block text-xs text-danger">{{ error }}</span>
  </label>
</template>
