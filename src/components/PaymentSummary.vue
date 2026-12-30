<script setup lang="ts">
import { computed } from 'vue'
import StatusBadge from './StatusBadge.vue'
import { formatDate, formatMoney } from '@/utils/format'
import type { Transaction } from '@/types'

const props = defineProps<{
  rows: { label: string; value: string }[]
  total: string | null
  transaction?: Transaction | null
}>()

const allRows = computed(() => {
  if (!props.transaction) return props.rows
  return [
    ...props.rows,
    { label: 'Referencia', value: props.transaction.reference },
    { label: 'Fecha', value: formatDate(props.transaction.createdAt) },
  ]
})
</script>

<template>
  <aside class="rounded-2xl bg-accent-soft p-6">
    <div class="flex items-center justify-between gap-3">
      <h2 class="text-xl font-bold">{{ transaction ? 'Comprobante' : 'Resumen' }}</h2>
      <StatusBadge v-if="transaction" :status="transaction.status" />
    </div>
    <dl class="mt-4">
      <div
        v-for="row in allRows"
        :key="row.label"
        class="flex justify-between gap-4 border-b border-dashed border-teal-700/40 py-2.5"
      >
        <dt class="text-teal-900">{{ row.label }}</dt>
        <dd class="text-right font-semibold wrap-anywhere">{{ row.value }}</dd>
      </div>
    </dl>
    <div class="mt-5 flex items-baseline justify-between gap-3">
      <span class="font-semibold">Total</span>
      <span class="text-3xl font-bold">{{ total ? formatMoney(total) : 'Bs –' }}</span>
    </div>
  </aside>
</template>
