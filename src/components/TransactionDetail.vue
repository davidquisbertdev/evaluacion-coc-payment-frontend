<script setup lang="ts">
import PaymentSummary from './PaymentSummary.vue'
import AppModal from './ui/AppModal.vue'
import type { Transaction } from '@/types'
import { getTransactionRows } from '@/utils/transaction'

defineProps<{ transaction: Transaction }>()
defineEmits<{ close: [] }>()
</script>

<template>
  <AppModal title="Detalle de la transacción" @close="$emit('close')">
    <PaymentSummary
      :rows="getTransactionRows(transaction)"
      :total="transaction.amount"
      :transaction="transaction"
    />
  </AppModal>
</template>
