<script setup lang="ts">
import { ref } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppModal from '@/components/ui/AppModal.vue'
import AppTable from '@/components/ui/AppTable.vue'

const open = ref(false)
const operators = [
  { id: 1, name: 'Entel', code: 'ENTEL' },
  { id: 2, name: 'Tigo', code: 'TIGO' },
]
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-3">
    <h1 class="text-3xl font-bold">Operadores</h1>
    <AppButton @click="open = true">Nuevo operador</AppButton>
  </div>

  <div class="mt-6">
    <AppTable :columns="['Nombre', 'Código']" :empty="operators.length === 0">
      <tr v-for="item in operators" :key="item.id">
        <td class="font-semibold">{{ item.name }}</td>
        <td>{{ item.code }}</td>
      </tr>
    </AppTable>
  </div>

  <AppModal v-if="open" title="Nuevo operador" @close="open = false">
    <p>formulario.</p>
  </AppModal>
</template>
