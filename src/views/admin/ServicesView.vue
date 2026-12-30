<script setup lang="ts">
import { reactive } from 'vue'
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
import { createCrud } from '@/services/crud'
import type { OperationType, Service } from '@/types'
import { TYPE_LABELS } from '@/utils/transaction'

interface ServiceInput {
  name: string
  description: string
  type: OperationType
}

const crud = createCrud<Service, ServiceInput>('/services')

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

const typeOptions = [
  { value: 'INVOICE', label: 'Factura' },
  { value: 'RECHARGE', label: 'Recarga' },
  { value: 'PACKAGE', label: 'Paquete' },
]

const form = reactive({ name: '', description: '', type: 'INVOICE' })

function open(item: Service | null) {
  form.name = item?.name ?? ''
  form.description = item?.description ?? ''
  form.type = item?.type ?? 'INVOICE'
  openForm(item)
}

function submit() {
  const name = form.name.trim()
  if (!name) formError.value = 'Escribe el nombre'
  else save({ name, description: form.description.trim(), type: form.type as OperationType })
}
</script>

<template>
  <CrudHeader
    v-model:status="status"
    title="Servicios"
    action="Nuevo servicio"
    @create="open(null)"
  />
  <AppAlert class="mt-6" :message="error" />

  <div class="mt-6">
    <AppTable
      :columns="['Nombre', 'Tipo', 'Descripción', 'Estado', 'Acciones']"
      :loading="loading && items.length === 0"
      :empty="items.length === 0"
    >
      <tr v-for="item in items" :key="item.id">
        <td class="font-semibold">{{ item.name }}</td>
        <td>{{ TYPE_LABELS[item.type] }}</td>
        <td class="max-w-72 truncate">{{ item.description || '–' }}</td>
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
    :title="editing ? 'Editar servicio' : 'Nuevo servicio'"
    @close="formOpen = false"
  >
    <form class="space-y-5" novalidate @submit.prevent="submit">
      <AppInput v-model="form.name" label="Nombre" maxlength="80" />
      <AppSelect v-model="form.type" label="Tipo" :options="typeOptions" />
      <AppInput v-model="form.description" label="Descripción (opcional)" maxlength="255" />
      <AppAlert :message="formError" />
      <AppButton type="submit" class="w-full" :disabled="saving">
        {{ saving ? 'Guardando...' : 'Guardar' }}
      </AppButton>
    </form>
  </AppModal>
</template>
