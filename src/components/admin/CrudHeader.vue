<script setup lang="ts">
import AppButton from '@/components/ui/AppButton.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import type { Status } from '@/types'

defineProps<{ title: string; action: string }>()
defineEmits<{ create: [] }>()

const status = defineModel<Status | ''>('status', { required: true })

const options = [
  { value: 'ACTIVE', label: 'Activos' },
  { value: 'INACTIVE', label: 'Inactivos' },
  { value: '', label: 'Todos' },
]
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-3">
    <h1 class="text-3xl font-bold">{{ title }}</h1>
    <AppButton @click="$emit('create')">{{ action }}</AppButton>
  </div>
  <AppSelect
    class="mt-6 sm:w-56"
    :model-value="status"
    label="Estado"
    :options="options"
    @update:model-value="status = $event as Status | ''"
  />
</template>
