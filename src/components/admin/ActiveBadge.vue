<script setup lang="ts">
import type { Status } from '@/types'

defineProps<{ status: Status }>()
</script>

<template>
  <span
    class="rounded-md px-2.5 py-1 text-sm font-bold"
    :class="status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-900' : 'bg-gray-200 text-gray-700'"
  >
    {{ status === 'ACTIVE' ? 'Activo' : 'Inactivo' }}
  </span>
</template>
