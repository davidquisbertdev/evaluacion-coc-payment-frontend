<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AppAlert from '@/components/ui/AppAlert.vue'
import AppTable from '@/components/ui/AppTable.vue'
import { getCustomers } from '@/services/admin'
import { getErrorMessage } from '@/services/api'
import type { Customer } from '@/types'

const customers = ref<Customer[]>([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    customers.value = await getCustomers()
  } catch (e) {
    error.value = getErrorMessage(e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <h1 class="text-3xl font-bold">Clientes</h1>
  <AppAlert class="mt-6" :message="error" />
  <div class="mt-6">
    <AppTable
      :columns="['Nombre', 'Documento', 'Celular', 'Operaciones']"
      :loading="loading"
      :empty="customers.length === 0"
    >
      <tr v-for="item in customers" :key="item.id">
        <td class="font-semibold">{{ item.name ?? 'Sin nombre' }}</td>
        <td>{{ item.documentNumber ?? '–' }}</td>
        <td>{{ item.phone ?? '–' }}</td>
        <td>{{ item._count.transactions }}</td>
      </tr>
    </AppTable>
  </div>
</template>
