<script setup lang="ts">
import type { TransactionStatus } from '@/types'

defineProps<{ status: TransactionStatus }>()

const styles: Record<TransactionStatus, { label: string; color: string }> = {
  EXITOSA: { label: 'Exitosa', color: 'bg-teal-800 text-white' },
  PENDIENTE: { label: 'Pendiente', color: 'bg-amber-300 text-ink' },
  FALLIDA: { label: 'Fallida', color: 'bg-red-800 text-white' },
}
</script>

<template>
  <span
    class="rounded-full px-2.5 py-1 text-xs leading-none font-semibold"
    :class="styles[status].color"
  >
    {{ styles[status].label }}
  </span>
</template>
