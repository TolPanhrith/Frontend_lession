<script setup>
defineProps({ columns: { type: Array, required: true }, rows: { type: Array, default: () => [] } })
</script>

<template>
  <div class="overflow-x-auto border-t border-border dark:border-dark-border">
    <table class="w-full min-w-[720px] border-collapse text-left">
      <thead>
        <tr class="text-xs uppercase tracking-wide text-text-secondary dark:text-dark-secondary">
          <th v-for="column in columns" :key="column.key" class="px-3 py-3 font-medium">
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, index) in rows"
          :key="row.id ?? index"
          class="border-t border-border/80 odd:bg-transparent even:bg-surface-muted/70 dark:border-dark-border dark:even:bg-dark-muted/60"
        >
          <td v-for="column in columns" :key="column.key" class="px-3 py-3 align-top">
            <slot :name="column.key" :row="row">{{ row[column.key] }}</slot>
          </td>
        </tr>
        <tr v-if="!rows.length">
          <td :colspan="columns.length" class="px-3 py-10 text-center text-text-secondary">No records found.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
