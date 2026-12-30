<script setup lang="ts">
import type { Status } from '@/types'

defineProps<{ status: Status; disabled: boolean }>()
defineEmits<{ edit: []; toggle: [] }>()

const styles = 'font-semibold underline underline-offset-4 disabled:opacity-50'
</script>

<template>
  <div class="flex gap-4">
    <button
      type="button"
      :class="[styles, 'text-brand']"
      :disabled="disabled"
      @click="$emit('edit')"
    >
      Editar
    </button>
    <button
      type="button"
      :class="[styles, status === 'ACTIVE' ? 'text-red-800' : 'text-emerald-800']"
      :disabled="disabled"
      @click="$emit('toggle')"
    >
      {{ status === 'ACTIVE' ? 'Desactivar' : 'Activar' }}
    </button>
  </div>
</template>
