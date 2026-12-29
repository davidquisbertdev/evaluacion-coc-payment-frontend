<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api } from '@/services/api'

interface Operator {
  id: number
  name: string
}

const operators = ref<Operator[]>([])
const error = ref('')

onMounted(async () => {
  try {
    const { data } = await api.get<Operator[]>('/operators', {
      params: { status: 'ACTIVE' },
    })
    operators.value = data
  } catch {
    error.value = 'No se pudo conectar con el backend'
  }
})
</script>

<template>
  <main class="mx-auto max-w-xl p-8">
    <h1 class="text-3xl font-bold text-emerald-800">Pagos COC</h1>
    <p v-if="error" class="mt-4 text-red-700">{{ error }}</p>
    <ul v-else class="mt-4 space-y-2">
      <li v-for="operator in operators" :key="operator.id" class="rounded-lg border p-3">
        {{ operator.name }}
      </li>
    </ul>
  </main>
</template>
