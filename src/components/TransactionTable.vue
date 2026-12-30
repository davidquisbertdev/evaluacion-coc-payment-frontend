<script setup lang="ts">
import StatusBadge from './StatusBadge.vue'
import AppTable from './ui/AppTable.vue'
import type { Transaction } from '@/types'
import { formatDate, formatMoney } from '@/utils/format'
import { TYPE_LABELS } from '@/utils/transaction'

defineProps<{ transactions: Transaction[]; loading: boolean }>()
defineEmits<{ select: [transaction: Transaction] }>()
</script>

<template>
  <AppTable
    :columns="['Referencia', 'Fecha', 'Tipo', 'Importe', 'Estado', 'Acciones']"
    :loading="loading"
    :empty="transactions.length === 0"
  >
    <tr v-for="item in transactions" :key="item.id">
      <td class="font-semibold">{{ item.reference }}</td>
      <td>{{ formatDate(item.createdAt) }}</td>
      <td>{{ TYPE_LABELS[item.transactionType] }}</td>
      <td class="tabular-nums">{{ formatMoney(item.amount) }}</td>
      <td><StatusBadge :status="item.status" /></td>
      <td>
        <button
          type="button"
          class="font-semibold text-brand underline underline-offset-4"
          @click="$emit('select', item)"
        >
          Ver detalle
        </button>
      </td>
    </tr>
  </AppTable>
</template>
