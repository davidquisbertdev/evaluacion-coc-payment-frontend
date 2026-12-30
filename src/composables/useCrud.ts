import { onMounted, ref, shallowRef, watch } from 'vue'
import { getErrorMessage } from '@/services/api'
import type { createCrud } from '@/services/crud'
import type { Status } from '@/types'

export function useCrud<T extends { id: number; status: Status }, Input extends object>(
  crud: ReturnType<typeof createCrud<T, Input>>,
) {
  const items = shallowRef<T[]>([])
  const status = ref<Status | ''>('ACTIVE')
  const loading = ref(false)
  const saving = ref(false)
  const error = ref('')
  const formError = ref('')
  const formOpen = ref(false)
  const editing = shallowRef<T | null>(null)
  const removing = shallowRef<T | null>(null)
  let lastRequest = 0

  async function load() {
    const request = ++lastRequest
    loading.value = true
    error.value = ''
    try {
      const data = await crud.list(status.value || undefined)
      if (request === lastRequest) items.value = data
    } catch (e) {
      if (request === lastRequest) error.value = getErrorMessage(e)
    } finally {
      if (request === lastRequest) loading.value = false
    }
  }

  function openForm(item: T | null) {
    editing.value = item
    formError.value = ''
    formOpen.value = true
  }

  async function save(input: Input) {
    if (saving.value) return
    saving.value = true
    formError.value = ''
    try {
      if (editing.value) await crud.update(editing.value.id, input)
      else await crud.create(input)
      formOpen.value = false
      await load()
    } catch (e) {
      formError.value = getErrorMessage(e)
    } finally {
      saving.value = false
    }
  }

  async function run(action: () => Promise<void>) {
    if (saving.value) return
    saving.value = true
    try {
      await action()
      await load()
    } catch (e) {
      error.value = getErrorMessage(e)
    } finally {
      saving.value = false
    }
  }

  async function toggleStatus(item: T) {
    if (saving.value) return
    const next: Status = item.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
    saving.value = true
    try {
      await crud.update(item.id, { status: next } as Partial<Input> & { status: Status })
      await load()
    } catch (e) {
      error.value = getErrorMessage(e)
    } finally {
      saving.value = false
    }
  }

  watch(status, load)
  onMounted(load)

  return {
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
  }
}
