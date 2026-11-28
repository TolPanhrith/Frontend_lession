<script setup>
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseTable from '@/components/ui/BaseTable.vue'
import PageHeader from '@/components/shared/PageHeader.vue'
import { useFeesStore } from '@/stores/fees'
import { useUiStore } from '@/stores/ui'

const fees = useFeesStore()
const ui = useUiStore()
</script>

<template>
  <PageHeader title="Fee Structure" description="Editable school fee types and amounts.">
    <BaseButton @click="ui.toast({ message: 'Fee structure saved' })">Save changes</BaseButton>
  </PageHeader>
  <BaseTable :columns="[{ key: 'name', label: 'Fee Type' }, { key: 'amount', label: 'Amount' }]" :rows="fees.structures">
    <template #amount="{ row }"><input class="w-32 rounded-md border border-border bg-surface px-2 py-1 dark:border-dark-border dark:bg-dark-surface" type="number" :value="row.amount" @input="fees.updateFee(row.id, $event.target.value)" /></template>
  </BaseTable>
</template>
