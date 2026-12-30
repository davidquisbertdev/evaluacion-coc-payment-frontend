import { ref } from 'vue'
import { getErrorMessage } from '@/services/api'
import type { Transaction } from '@/types'

export function usePayment() {
  const step = ref<'form' | 'review' | 'done'>('form')
  const loading = ref(false)
  const error = ref('')
  const result = ref<Transaction | null>(null)
  let idempotencyKey = ''

  function review() {
    idempotencyKey = crypto.randomUUID()
    error.value = ''
    step.value = 'review'
  }

  async function confirm(pay: (key: string) => Promise<Transaction>) {
    if (loading.value) return
    loading.value = true
    error.value = ''
    try {
      result.value = await pay(idempotencyKey)
      step.value = 'done'
    } catch (e) {
      error.value = getErrorMessage(e)
    } finally {
      loading.value = false
    }
  }

  function backToForm() {
    error.value = ''
    result.value = null
    step.value = 'form'
  }

  return { step, loading, error, result, review, confirm, backToForm }
}
