<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import PaymentLayout from '@/components/PaymentLayout.vue'
import PaymentSteps from '@/components/PaymentSteps.vue'
import PaymentSummary from '@/components/PaymentSummary.vue'
import AppAlert from '@/components/ui/AppAlert.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import OptionButton from '@/components/ui/OptionButton.vue'
import { usePayment } from '@/composables/usePayment'
import { getErrorMessage } from '@/services/api'
import { createRecharge, getActiveOperators } from '@/services/payments'
import type { Operator } from '@/types'

const MIN_AMOUNT = 1
const MAX_AMOUNT = 13200
const QUICK_AMOUNTS = ['10', '20', '30', '50', '100']

const { step, loading, error, result, review, confirm, backToForm } = usePayment()

const operators = ref<Operator[]>([])
const operatorId = ref<number | null>(null)
const phone = ref('')
const amount = ref('')
const formError = ref('')

const operator = computed(() => operators.value.find((o) => o.id === operatorId.value))

const cleanAmount = computed(() => amount.value.replace(',', '.'))
const isValidAmount = computed(() => {
  const value = Number(cleanAmount.value)
  return (
    /^\d{1,5}(\.\d{1,2})?$/.test(cleanAmount.value) && value >= MIN_AMOUNT && value <= MAX_AMOUNT
  )
})

const rows = computed(() => [
  { label: 'Operación', value: 'Recarga' },
  { label: 'Operador', value: operator.value?.name ?? '–' },
  { label: 'Celular', value: phone.value || '–' },
])

onMounted(async () => {
  try {
    operators.value = await getActiveOperators()
  } catch (e) {
    formError.value = getErrorMessage(e)
  }
})

function validate(): string {
  if (!operatorId.value) return 'Elige un operador'
  if (!/^\d{8}$/.test(phone.value)) return 'El celular debe tener 8 dígitos'
  if (!isValidAmount.value) {
    return `El monto debe estar entre Bs ${MIN_AMOUNT} y Bs ${MAX_AMOUNT}, con máximo 2 decimales`
  }
  return ''
}

function submit() {
  formError.value = validate()
  if (!formError.value) review()
}

function pay() {
  const input = { operatorId: operatorId.value!, phone: phone.value, amount: cleanAmount.value }
  return confirm((key) => createRecharge(input, key))
}

function restart() {
  operatorId.value = null
  phone.value = ''
  amount.value = ''
  backToForm()
}
</script>

<template>
  <PaymentLayout
    title="Recarga tu crédito"
    description="Elige el operador, confirma el número y escribe un monto."
  >
    <form v-if="step === 'form'" class="space-y-6" novalidate @submit.prevent="submit">
      <fieldset>
        <legend class="mb-2 font-semibold">Operador</legend>
        <div class="grid grid-cols-3 gap-2.5">
          <OptionButton
            v-for="item in operators"
            :key="item.id"
            :selected="item.id === operatorId"
            @click="operatorId = item.id"
          >
            {{ item.name }}
          </OptionButton>
        </div>
      </fieldset>

      <div>
        <AppInput
          v-model="phone"
          label="Número de celular"
          only="digits"
          inputmode="numeric"
          maxlength="8"
        />
      </div>

      <div>
        <AppInput
          v-model="amount"
          label="Monto en bolivianos"
          only="decimal"
          inputmode="decimal"
          placeholder="Ejemplo: 20"
        />
        <div class="mt-2.5 grid grid-cols-5 gap-2">
          <OptionButton
            v-for="value in QUICK_AMOUNTS"
            :key="value"
            :selected="cleanAmount === value"
            @click="amount = value"
          >
            {{ value }}
          </OptionButton>
        </div>
      </div>

      <AppAlert :message="formError" />
      <AppButton type="submit" class="w-full">Revisar operación</AppButton>
    </form>

    <!-- Pasos 2 y 3: confirmación y resultado -->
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
      <PaymentSummary
        :rows="rows"
        :total="isValidAmount ? cleanAmount : null"
        :transaction="result"
      />
    </template>
  </PaymentLayout>
</template>
