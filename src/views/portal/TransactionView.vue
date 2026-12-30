<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import PaymentLayout from '@/components/PaymentLayout.vue'
import PaymentSummary from '@/components/PaymentSummary.vue'
import AppAlert from '@/components/ui/AppAlert.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import { getErrorMessage } from '@/services/api'
import { getTransaction } from '@/services/payments'
import type { Transaction } from '@/types'
import { formatDays, formatPeriod } from '@/utils/format'

const TYPE_LABELS = { RECHARGE: 'Recarga', PACKAGE: 'Paquete', INVOICE: 'Factura' }

const reference = ref('')
const transaction = ref<Transaction | null>(null)
const loading = ref(false)
const error = ref('')

// Solo agrega los datos que tiene ese tipo de operación.
const rows = computed(() => {
  const t = transaction.value
  if (!t) return []
  const list = [
    { label: 'Operación', value: TYPE_LABELS[t.transactionType] },
    { label: 'Servicio', value: t.service.name },
  ]
  if (t.operator) list.push({ label: 'Operador', value: t.operator.name })
  if (t.package) {
    list.push({ label: 'Paquete', value: t.package.name })
    list.push({ label: 'Vigencia', value: formatDays(t.package.validityDays) })
  }
  if (t.invoice) {
    list.push({ label: 'Código', value: t.invoice.code })
    list.push({ label: 'Periodo', value: formatPeriod(t.invoice.period) })
  }
  if (t.phone) list.push({ label: 'Celular', value: t.phone })
  return list
})

watch(reference, () => {
  transaction.value = null
  error.value = ''
})

async function search() {
  if (loading.value) return
  const value = reference.value.trim()
  transaction.value = null
  error.value = value ? '' : 'Escribe la referencia de tu comprobante'
  if (!value) return

  loading.value = true
  try {
    const data = await getTransaction(value)
    if (reference.value.trim() === value) transaction.value = data
  } catch (e) {
    if (reference.value.trim() === value) error.value = getErrorMessage(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <PaymentLayout
    title="Consulta una transacción"
    description="Escribe la referencia que aparece en tu comprobante."
  >
    <form class="space-y-6" novalidate @submit.prevent="search">
      <AppInput
        v-model="reference"
        label="Referencia"
        maxlength="40"
        placeholder="Ejemplo: TX-02BA24FD94C2"
      />
      <AppAlert :message="error" />
      <AppButton type="submit" class="w-full" :disabled="loading">
        {{ loading ? 'Consultando...' : 'Consultar' }}
      </AppButton>
    </form>

    <template #summary>
      <PaymentSummary
        v-if="transaction"
        :rows="rows"
        :total="transaction.amount"
        :transaction="transaction"
      />
    </template>
  </PaymentLayout>
</template>
