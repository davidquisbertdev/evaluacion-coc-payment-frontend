<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import ActiveBadge from '@/components/admin/ActiveBadge.vue'
import CrudHeader from '@/components/admin/CrudHeader.vue'
import RowActions from '@/components/admin/RowActions.vue'
import AppAlert from '@/components/ui/AppAlert.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppModal from '@/components/ui/AppModal.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppTable from '@/components/ui/AppTable.vue'
import { useCrud } from '@/composables/useCrud'
import { getErrorMessage } from '@/services/api'
import { createCrud } from '@/services/crud'
import { getActiveOperators } from '@/services/payments'
import type { Operator, Package } from '@/types'
import { formatDays, formatMoney } from '@/utils/format'

interface PackageInput {
  operatorId?: number
  name: string
  price: string
  validityDays: number
}

const crud = createCrud<Package, PackageInput>('/packages')

const {
  items,
  status,
  loading,
  saving,
  error,
  formError,
  formOpen,
  editing,
  openForm,
  save,
  toggleStatus,
} = useCrud(crud)

const operators = ref<Operator[]>([])
// operatorId 0: todavía no eligió operador.
const form = reactive({ operatorId: 0, name: '', price: '', validityDays: '' })

// Operadores activos, más el del paquete que se edita aunque esté inactivo.
const operatorOptions = computed(() => {
  const options = operators.value.map((o) => ({ value: o.id, label: o.name }))
  const current = editing.value?.operator
  if (current && !options.some((o) => o.value === current.id)) {
    options.push({ value: current.id, label: `${current.name} (inactivo)` })
  }
  return [{ value: 0, label: 'Elige un operador' }, ...options]
})

onMounted(async () => {
  try {
    operators.value = await getActiveOperators()
  } catch (e) {
    error.value = getErrorMessage(e)
  }
})

function open(item: Package | null) {
  form.operatorId = item?.operatorId ?? 0
  form.name = item?.name ?? ''
  form.price = item?.price ?? ''
  form.validityDays = item ? String(item.validityDays) : ''
  openForm(item)
}

function submit() {
  const name = form.name.trim()
  const price = form.price.replace(',', '.')
  const validityDays = Number(form.validityDays)
  if (!form.operatorId) formError.value = 'Elige un operador'
  else if (!name) formError.value = 'Escribe el nombre'
  else if (!/^\d{1,5}(\.\d{1,2})?$/.test(price) || Number(price) <= 0) {
    formError.value = 'El precio debe ser mayor que cero, con máximo 2 decimales'
  } else if (validityDays < 1) formError.value = 'La vigencia mínima es de 1 día'
  else {
    // Al editar, solo envía el operador si cambió.
    const operatorId = editing.value?.operatorId === form.operatorId ? undefined : form.operatorId
    save({ operatorId, name, price, validityDays })
  }
}
</script>

<template>
  <CrudHeader
    v-model:status="status"
    title="Paquetes"
    action="Nuevo paquete"
    @create="open(null)"
  />
  <AppAlert class="mt-6" :message="error" />

  <div class="mt-6">
    <AppTable
      :columns="['Nombre', 'Operador', 'Precio', 'Vigencia', 'Estado', 'Acciones']"
      :loading="loading && items.length === 0"
      :empty="items.length === 0"
    >
      <tr v-for="item in items" :key="item.id">
        <td class="font-semibold">{{ item.name }}</td>
        <td>{{ item.operator.name }}</td>
        <td class="tabular-nums">{{ formatMoney(item.price) }}</td>
        <td>{{ formatDays(item.validityDays) }}</td>
        <td><ActiveBadge :status="item.status" /></td>
        <td>
          <RowActions
            :status="item.status"
            :disabled="saving"
            @edit="open(item)"
            @toggle="toggleStatus(item)"
          />
        </td>
      </tr>
    </AppTable>
  </div>

  <AppModal
    v-if="formOpen"
    :title="editing ? 'Editar paquete' : 'Nuevo paquete'"
    @close="formOpen = false"
  >
    <form class="space-y-5" novalidate @submit.prevent="submit">
      <AppSelect v-model="form.operatorId" label="Operador" :options="operatorOptions" />
      <AppInput v-model="form.name" label="Nombre" maxlength="80" />
      <div class="grid gap-4 sm:grid-cols-2">
        <AppInput
          v-model="form.price"
          label="Precio en bolivianos"
          only="decimal"
          inputmode="decimal"
          placeholder="Ejemplo: 12.50"
        />
        <AppInput
          v-model="form.validityDays"
          label="Vigencia en días"
          only="digits"
          inputmode="numeric"
          maxlength="3"
        />
      </div>
      <AppAlert :message="formError" />
      <AppButton type="submit" class="w-full" :disabled="saving">
        {{ saving ? 'Guardando...' : 'Guardar' }}
      </AppButton>
    </form>
  </AppModal>
</template>
