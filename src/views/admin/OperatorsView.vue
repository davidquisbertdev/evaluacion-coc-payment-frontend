<script setup lang="ts">
import { reactive } from 'vue'
import ActiveBadge from '@/components/admin/ActiveBadge.vue'
import ConfirmRemove from '@/components/admin/ConfirmRemove.vue'
import CrudHeader from '@/components/admin/CrudHeader.vue'
import RowActions from '@/components/admin/RowActions.vue'
import AppAlert from '@/components/ui/AppAlert.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppModal from '@/components/ui/AppModal.vue'
import AppTable from '@/components/ui/AppTable.vue'
import { useCrud } from '@/composables/useCrud'
import { createCrud } from '@/services/crud'
import type { Operator } from '@/types'

const crud = createCrud<Operator, { name: string; code: string }>('/operators')
const {
  items,
  status,
  loading,
  saving,
  error,
  formError,
  formOpen,
  editing,
  removing,
  openForm,
  save,
  toggleStatus,
} = useCrud(crud)

const form = reactive({ name: '', code: '' })

function open(item: Operator | null) {
  form.name = item?.name ?? ''
  form.code = item?.code ?? ''
  openForm(item)
}

function submit() {
  const name = form.name.trim()
  const code = form.code.trim().toUpperCase()
  if (!name) formError.value = 'Escribe el nombre'
  else if (!/^[A-Z0-9_]{2,20}$/.test(code)) {
    formError.value = 'El código debe tener de 2 a 20 letras o números, sin espacios'
  } else save({ name, code })
}
</script>

<template>
  <CrudHeader
    v-model:status="status"
    title="Operadores"
    action="Nuevo operador"
    @create="open(null)"
  />
  <AppAlert class="mt-6" :message="error" />

  <div class="mt-6">
    <AppTable
      :columns="['Nombre', 'Código', 'Estado', 'Acciones']"
      :loading="loading && items.length === 0"
      :empty="items.length === 0"
    >
      <tr v-for="item in items" :key="item.id">
        <td class="font-semibold">{{ item.name }}</td>
        <td>{{ item.code }}</td>
        <td><ActiveBadge :status="item.status" /></td>
        <td>
          <RowActions
            :status="item.status"
            :disabled="saving"
            @edit="open(item)"
            @toggle="toggleStatus(item)"
            @remove="removing = item"
          />
        </td>
      </tr>
    </AppTable>
  </div>

  <AppModal
    v-if="formOpen"
    :title="editing ? 'Editar operador' : 'Nuevo operador'"
    @close="formOpen = false"
  >
    <form class="space-y-5" novalidate @submit.prevent="submit">
      <AppInput v-model="form.name" label="Nombre" maxlength="80" />
      <AppInput v-model="form.code" label="Código" maxlength="20" placeholder="Ejemplo: ENTEL" />
      <AppAlert :message="formError" />
      <AppButton type="submit" class="w-full" :disabled="saving">
        {{ saving ? 'Guardando...' : 'Guardar' }}
      </AppButton>
    </form>
  </AppModal>
</template>
