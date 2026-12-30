<script setup lang="ts">
import { computed, ref } from 'vue'
import PaymentLayout from '@/components/PaymentLayout.vue'
import PaymentSummary from '@/components/PaymentSummary.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import OptionButton from '@/components/ui/OptionButton.vue'

const operators = [
  { id: 1, name: 'Entel' },
  { id: 2, name: 'Tigo' },
  { id: 3, name: 'Viva' },
]
const quickAmounts = ['10', '20', '30', '50', '100']

const operatorId = ref<number | null>(null)
const phone = ref('')
const amount = ref('')

const operator = computed(() => operators.find((o) => o.id === operatorId.value))

const rows = computed(() => [
  { label: 'Operación', value: 'Recarga' },
  { label: 'Operador', value: operator.value?.name ?? '–' },
  { label: 'Celular', value: phone.value || '–' },
])
</script>

<template>
  <PaymentLayout
    title="Recarga tu crédito"
    description="Elige el operador, confirma el número y escribe un monto."
  >
    <form class="space-y-6" @submit.prevent>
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
        <AppInput v-model="phone" label="Número de celular" inputmode="numeric" maxlength="8" />
      </div>

      <div>
        <AppInput
          v-model="amount"
          label="Monto en bolivianos"
          inputmode="decimal"
          placeholder="Ejemplo: 20"
        />
        <div class="mt-2.5 grid grid-cols-5 gap-2">
          <OptionButton
            v-for="value in quickAmounts"
            :key="value"
            :selected="amount === value"
            @click="amount = value"
          >
            {{ value }}
          </OptionButton>
        </div>
      </div>

      <AppButton type="submit" class="w-full">Revisar operación</AppButton>
    </form>

    <template #summary>
      <PaymentSummary :rows="rows" :total="amount ? `Bs ${amount}` : 'Bs –'" />
    </template>
  </PaymentLayout>
</template>
