<script setup lang="ts">
import { onMounted, ref } from 'vue'
import StatusBadge from '@/components/StatusBadge.vue'
import TransactionDetail from '@/components/TransactionDetail.vue'
import TransactionTable from '@/components/TransactionTable.vue'
import AppAlert from '@/components/ui/AppAlert.vue'
import { getDashboard, getTransactions } from '@/services/admin'
import { getErrorMessage } from '@/services/api'
import type { DashboardItem, Transaction } from '@/types'
import { formatMoney } from '@/utils/format'

const summary = ref<DashboardItem[]>([])
const latest = ref<Transaction[]>([])
const selected = ref<Transaction | null>(null)
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const [items, page] = await Promise.all([getDashboard(), getTransactions({ limit: 5 })])
    summary.value = items
    latest.value = page.data
  } catch (e) {
    error.value = getErrorMessage(e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <h1 class="text-3xl font-bold">Dashboard</h1>
  <AppAlert class="mt-6" :message="error" />

  <div class="mt-6 grid gap-4 md:grid-cols-3">
    <div
      v-for="item in summary"
      :key="item.status"
      class="rounded-2xl border border-line bg-white p-5"
    >
      <StatusBadge :status="item.status" />
      <p class="mt-3 text-3xl font-bold">{{ formatMoney(item.amount) }}</p>
      <p class="mt-1 text-muted">
        {{ item.count }} {{ item.count === 1 ? 'transacción' : 'transacciones' }}
      </p>
    </div>
  </div>

  <h2 class="mt-8 mb-4 text-xl font-bold">Últimas transacciones</h2>
  <TransactionTable :transactions="latest" :loading="loading" @select="selected = $event" />
  <TransactionDetail v-if="selected" :transaction="selected" @close="selected = null" />
</template>
