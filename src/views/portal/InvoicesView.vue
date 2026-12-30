<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import PaymentLayout from '@/components/PaymentLayout.vue'
import PaymentSteps from '@/components/PaymentSteps.vue'
import PaymentSummary from '@/components/PaymentSummary.vue'
import AppAlert from '@/components/ui/AppAlert.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import OptionButton from '@/components/ui/OptionButton.vue'
import { usePayment } from '@/composables/usePayment'
import { getErrorMessage } from '@/services/api'
import { getInvoiceServices, getPendingInvoices, payInvoice } from '@/services/payments'
import type { Invoice, Service } from '@/types'
import { formatMoney, formatPeriod } from '@/utils/format'

const { step, loading, error, result, review, confirm, backToForm } = usePayment()

const services = ref<Service[]>([])
const invoices = ref<Invoice[]>([])
const serviceId = ref<number | null>(null)
const code = ref('')
const invoiceId = ref<number | null>(null)
const searching = ref(false)
const formError = ref('')
const successMessage = ref('')

const service = computed(() => services.value.find((s) => s.id === serviceId.value))
const selected = computed(() => invoices.value.find((i) => i.id === invoiceId.value))

const rows = computed(() => [
  { label: 'Operación', value: 'Factura' },
  { label: 'Servicio', value: service.value?.name ?? '–' },
  { label: 'Código', value: code.value || '–' },
  { label: 'Titular', value: selected.value?.customer.name ?? '–' },
  { label: 'Periodo', value: selected.value ? formatPeriod(selected.value.period) : '–' },
])

onMounted(async () => {
  try {
    services.value = await getInvoiceServices()
  } catch (e) {
    formError.value = getErrorMessage(e)
  }
})

watch([serviceId, code], clearInvoices)

function clearInvoices() {
  invoices.value = []
  invoiceId.value = null
  formError.value = ''
  successMessage.value = ''
}

function selectInvoice(id: number) {
  invoiceId.value = id
  formError.value = ''
}

async function search() {
  clearInvoices()
  if (!serviceId.value) {
    formError.value = 'Elige una empresa o servicio'
    return
  }
  if (!code.value.trim()) {
    formError.value = 'Escribe tu código de cliente'
    return
  }
  searching.value = true
  try {
    invoices.value = await getPendingInvoices(code.value.trim(), serviceId.value)
    if (invoices.value.length === 0) {
      successMessage.value = '¡Estás al día! No tienes deudas pendientes.'
    }
    if (invoices.value.length === 1) invoiceId.value = invoices.value[0]!.id
  } catch (e) {
    formError.value = getErrorMessage(e)
  } finally {
    searching.value = false
  }
}

// Primero consulta; cuando ya hay deudas, pasa a revisar.
function submit() {
  if (searching.value) return
  if (invoices.value.length === 0) return search()
  formError.value = invoiceId.value ? '' : 'Elige la factura que quieres pagar'
  if (!formError.value) review()
}

function pay() {
  return confirm((key) => payInvoice(invoiceId.value!, key))
}

function restart() {
  serviceId.value = null
  code.value = ''
  clearInvoices()
  backToForm()
}
</script>

<template>
  <PaymentLayout
    title="Paga una factura"
    description="Busca la deuda con tu código de cliente y confirma el pago."
  >
    <form v-if="step === 'form'" class="space-y-6" novalidate @submit.prevent="submit">
      <!-- Mientras busca, no se puede cambiar la empresa ni el código. -->
      <fieldset :disabled="searching" class="space-y-6">
        <div>
          <p class="mb-2 font-semibold">Empresa o servicio</p>
          <div class="grid gap-2.5 sm:grid-cols-3">
            <OptionButton
              v-for="item in services"
              :key="item.id"
              :selected="item.id === serviceId"
              @click="serviceId = item.id"
            >
              {{ item.name }}
            </OptionButton>
          </div>
        </div>
        <AppInput
          v-model="code"
          label="Código de cliente"
          maxlength="30"
          placeholder="Ejemplo: 100245"
        />
      </fieldset>

      <div v-if="invoices.length">
        <p class="mb-2 font-semibold">Deudas pendientes</p>
        <div class="space-y-2.5">
          <OptionButton
            v-for="item in invoices"
            :key="item.id"
            :selected="item.id === invoiceId"
            class="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
            @click="selectInvoice(item.id)"
          >
            <span>
              {{ formatPeriod(item.period) }}
              <span class="block text-sm font-normal text-muted">{{ item.customer.name }}</span>
            </span>
            <span class="whitespace-nowrap">{{ formatMoney(item.amount) }}</span>
          </OptionButton>
        </div>
      </div>

      <AppAlert :message="successMessage" type="success" />
      <AppAlert :message="formError" />
      <AppButton type="submit" class="w-full" :disabled="searching">
        {{
          searching ? 'Consultando...' : invoices.length ? 'Revisar operación' : 'Consultar deuda'
        }}
      </AppButton>
    </form>

    <PaymentSteps
      v-else
      :transaction="result"
      :loading="loading"
      :error="error"
      @confirm="pay"
      @back="backToForm"
      @restart="restart"
    />

    <template #summary>
      <PaymentSummary :rows="rows" :total="selected?.amount ?? null" :transaction="result" />
    </template>
  </PaymentLayout>
</template>
