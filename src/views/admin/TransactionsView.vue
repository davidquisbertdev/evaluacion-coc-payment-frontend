<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import TransactionDetail from '@/components/TransactionDetail.vue'
import TransactionTable from '@/components/TransactionTable.vue'
import AppAlert from '@/components/ui/AppAlert.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import { getTransactions } from '@/services/admin'
import { getErrorMessage } from '@/services/api'
import type { Transaction } from '@/types'

const LIMIT = 10
const statusOptions = [
  { value: '', label: 'Todos' },
  { value: 'EXITOSA', label: 'Exitosa' },
  { value: 'PENDIENTE', label: 'Pendiente' },
  { value: 'FALLIDA', label: 'Fallida' },
]
const typeOptions = [
  { value: '', label: 'Todos' },
  { value: 'RECHARGE', label: 'Recarga' },
  { value: 'PACKAGE', label: 'Paquete' },
  { value: 'INVOICE', label: 'Factura' },
]

const filters = reactive({ status: '', type: '', from: '', to: '' })
const page = ref(1)
const total = ref(0)
const transactions = ref<Transaction[]>([])
const selected = ref<Transaction | null>(null)
const loading = ref(false)
const error = ref('')
let lastRequest = 0

const totalPages = computed(() => Math.max(1, Math.ceil(total.value / LIMIT)))

async function load() {
  const request = ++lastRequest
  loading.value = true
  error.value = ''
  try {
    const result = await getTransactions({ ...filters, page: page.value, limit: LIMIT })
    // Si ya se hizo otra búsqueda, ignora esta respuesta.
    if (request !== lastRequest) return
    transactions.value = result.data
    total.value = result.total
  } catch (e) {
    if (request === lastRequest) error.value = getErrorMessage(e)
  } finally {
    if (request === lastRequest) loading.value = false
  }
}

function goTo(value: number) {
  page.value = value
  load()
}

// Al cambiar un filtro, vuelve a la primera página.
watch(filters, () => goTo(1))
onMounted(load)
</script>

<template>
  <h1 class="text-3xl font-bold">Transacciones</h1>

  <div class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <AppSelect v-model="filters.status" label="Estado" :options="statusOptions" />
    <AppSelect v-model="filters.type" label="Tipo" :options="typeOptions" />
    <AppInput v-model="filters.from" label="Desde" type="date" :max="filters.to" />
    <AppInput v-model="filters.to" label="Hasta" type="date" :min="filters.from" />
  </div>

  <AppAlert class="mt-6" :message="error" />
  <div class="mt-6">
    <TransactionTable :transactions="transactions" :loading="loading" @select="selected = $event" />
  </div>

  <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
    <p class="text-muted">{{ total }} en total. Página {{ page }} de {{ totalPages }}</p>
    <div class="flex gap-2">
      <AppButton variant="secondary" :disabled="loading || page <= 1" @click="goTo(page - 1)">
        Anterior
      </AppButton>
      <AppButton
        variant="secondary"
        :disabled="loading || page >= totalPages"
        @click="goTo(page + 1)"
      >
        Siguiente
      </AppButton>
    </div>
  </div>

  <TransactionDetail v-if="selected" :transaction="selected" @close="selected = null" />
</template>
