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
import { getActiveOperators, getActivePackages, purchasePackage } from '@/services/payments'
import type { Operator, Package } from '@/types'
import { formatDays, formatMoney } from '@/utils/format'

const { step, loading, error, result, review, confirm, backToForm } = usePayment()

const operators = ref<Operator[]>([])
const packages = ref<Package[]>([])
const operatorId = ref<number | null>(null)
const packageId = ref<number | null>(null)
const phone = ref('')
const loadingPackages = ref(false)
const formError = ref('')

const operator = computed(() => operators.value.find((o) => o.id === operatorId.value))
const selected = computed(() => packages.value.find((p) => p.id === packageId.value))

const rows = computed(() => [
  { label: 'Operación', value: 'Paquete' },
  { label: 'Operador', value: operator.value?.name ?? '–' },
  { label: 'Paquete', value: selected.value?.name ?? '–' },
  { label: 'Vigencia', value: selected.value ? formatDays(selected.value.validityDays) : '–' },
  { label: 'Celular', value: phone.value || '–' },
])

onMounted(async () => {
  try {
    operators.value = await getActiveOperators()
  } catch (e) {
    formError.value = getErrorMessage(e)
  }
})

async function selectOperator(id: number) {
  operatorId.value = id
  packageId.value = null
  packages.value = []
  formError.value = ''
  loadingPackages.value = true
  try {
    const data = await getActivePackages(id)
    if (operatorId.value === id) packages.value = data
  } catch (e) {
    if (operatorId.value === id) formError.value = getErrorMessage(e)
  } finally {
    if (operatorId.value === id) loadingPackages.value = false
  }
}

function validate(): string {
  if (!operatorId.value) return 'Elige un operador'
  if (!packageId.value) return 'Elige un paquete'
  if (!/^\d{8}$/.test(phone.value)) return 'El celular debe tener 8 dígitos'
  return ''
}

function submit() {
  formError.value = validate()
  if (!formError.value) review()
}

function pay() {
  const input = { packageId: packageId.value!, phone: phone.value }
  return confirm((key) => purchasePackage(input, key))
}

function restart() {
  operatorId.value = null
  packageId.value = null
  packages.value = []
  phone.value = ''
  backToForm()
}
</script>

<template>
  <PaymentLayout
    title="Compra un paquete"
    description="Elige un paquete de tu operador y el número que lo recibirá."
  >
    <form v-if="step === 'form'" class="space-y-6" novalidate @submit.prevent="submit">
      <fieldset>
        <legend class="mb-2 font-semibold">Operador</legend>
        <div class="grid grid-cols-3 gap-2.5">
          <OptionButton
            v-for="item in operators"
            :key="item.id"
            :selected="item.id === operatorId"
            @click="selectOperator(item.id)"
          >
            {{ item.name }}
          </OptionButton>
        </div>
      </fieldset>

      <fieldset v-if="operatorId">
        <legend class="mb-2 font-semibold">Paquetes disponibles</legend>
        <p v-if="loadingPackages" class="text-muted">Cargando paquetes...</p>
        <p v-else-if="packages.length === 0 && !formError" class="text-muted">
          Este operador no tiene paquetes disponibles.
        </p>
        <div class="space-y-2.5">
          <OptionButton
            v-for="item in packages"
            :key="item.id"
            :selected="item.id === packageId"
            class="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
            @click="packageId = item.id"
          >
            <span>
              {{ item.name }}
              <span class="block text-sm font-normal text-muted">
                Vigencia: {{ formatDays(item.validityDays) }}
              </span>
            </span>
            <span class="whitespace-nowrap">{{ formatMoney(item.price) }}</span>
          </OptionButton>
        </div>
      </fieldset>

      <AppInput
        v-model="phone"
        label="Número de celular que lo recibirá"
        only="digits"
        inputmode="numeric"
        maxlength="8"
      />

      <AppAlert :message="formError" />
      <AppButton type="submit" class="w-full">Revisar operación</AppButton>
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
      <PaymentSummary :rows="rows" :total="selected?.price ?? null" :transaction="result" />
    </template>
  </PaymentLayout>
</template>
