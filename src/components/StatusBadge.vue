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
  <span
    class="rounded-full px-2.5 py-1 text-xs font-semibold leading-none uppercase"
    :class="colors[status]"
  >
    {{ status }}
  </span>
</template>
