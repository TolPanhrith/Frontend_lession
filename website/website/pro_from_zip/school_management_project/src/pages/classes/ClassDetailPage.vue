<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useClassesStore } from '@/stores/classes'

const route = useRoute()
const classesStore = useClassesStore()
const schoolClass = computed(() => classesStore.byId(route.params.id))
</script>

<template>
  <PageHeader :title="schoolClass?.gradeSection || 'Class detail'" :description="`Homeroom teacher: ${schoolClass?.teacher || ''}`" />
  <BaseTable :columns="[{ key: 'id', label: 'ID' }, { key: 'name', label: 'Name' }, { key: 'guardian', label: 'Guardian' }, { key: 'status', label: 'Status' }]" :rows="classesStore.roster(route.params.id)">
    <template #status="{ row }"><BaseBadge :tone="row.status === 'Active' ? 'success' : 'muted'">{{ row.status }}</BaseBadge></template>
  </BaseTable>
</template>
