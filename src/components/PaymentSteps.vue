<script setup lang="ts">
import AppAlert from './ui/AppAlert.vue'
import AppButton from './ui/AppButton.vue'
import type { Transaction } from '@/types'

defineProps<{ transaction: Transaction | null; loading: boolean; error: string }>()
defineEmits<{ confirm: []; back: []; restart: [] }>()

const messages = {
  EXITOSA: {
    title: 'Pago realizado',
    text: 'Guarda la referencia para consultar esta transacción cuando quieras.',
  },
  PENDIENTE: {
    title: 'Pago en proceso',
    text: 'Todavía no hay confirmación. Consulta el estado con la referencia.',
  },
  FALLIDA: {
    title: 'No se pudo completar el pago',
    text: 'La operación no se realizó. Revisa los datos y vuelve a intentarlo.',
  },
}
</script>

<template>
  <div v-if="transaction">
    <h2 class="text-2xl font-bold">{{ messages[transaction.status].title }}</h2>
    <p class="mt-2 text-muted">{{ messages[transaction.status].text }}</p>
    <AppButton v-if="transaction.status === 'FALLIDA'" class="mt-6 w-full" @click="$emit('back')">
      Volver a intentar
    </AppButton>
    <AppButton v-else class="mt-6 w-full" @click="$emit('restart')">
      Hacer otra operación
    </AppButton>
  </div>

  <div v-else class="space-y-5">
    <div>
      <h2 class="text-2xl font-bold">Revisa antes de confirmar</h2>
      <p class="mt-2 text-muted">Verifica los datos del resumen</p>
    </div>
    <AppAlert :message="error" />
    <div class="flex flex-col gap-3 sm:flex-row">
      <AppButton class="flex-1" :disabled="loading" @click="$emit('confirm')">
        {{ loading ? 'Procesando...' : 'Confirmar pago' }}
      </AppButton>
      <AppButton variant="secondary" :disabled="loading" @click="$emit('back')">
        Corregir datos
      </AppButton>
    </div>
  </div>
</template>
