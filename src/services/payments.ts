import { api } from './api'
import type { Operator, Transaction } from '@/types'

export async function getActiveOperators() {
  const { data } = await api.get<Operator[]>('/operators', { params: { status: 'ACTIVE' } })
  return data
}

export interface RechargeInput {
  operatorId: number
  phone: string
  amount: string
}

export async function createRecharge(input: RechargeInput, idempotencyKey: string) {
  const { data } = await api.post<Transaction>('/transactions/recharge', input, {
    headers: { 'Idempotency-Key': idempotencyKey },
  })
  return data
}
