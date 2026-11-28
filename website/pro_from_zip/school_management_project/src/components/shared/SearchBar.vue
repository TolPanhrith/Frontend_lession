<script setup>
import BaseInput from '@/components/ui/BaseInput.vue'
defineProps({ modelValue: String, placeholder: { type: String, default: 'Search' } })
defineEmits(['update:modelValue'])
</script>

<template>
  <BaseInput :model-value="modelValue" :placeholder="placeholder" @update:model-value="$emit('update:modelValue', $event)" />
</template>
