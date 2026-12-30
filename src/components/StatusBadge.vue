<script setup lang="ts">
import type { TransactionStatus } from '@/types'

defineProps<{ status: TransactionStatus }>()

const colors: Record<TransactionStatus, string> = {
  EXITOSA: 'bg-teal-800 text-white',
  PENDIENTE: 'bg-amber-300 text-ink',
  FALLIDA: 'bg-red-800 text-white',
}
</script>

<template>
  <span class="rounded-md px-2.5 py-1 text-sm font-bold" :class="colors[status]">
    {{ status }}
  </span>
</template>
