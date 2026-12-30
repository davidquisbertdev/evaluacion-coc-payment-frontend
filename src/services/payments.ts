import { api } from './api'
import type {
  Operator,
  Package,
  PackagePurchaseRequest,
  RechargeRequest,
  Transaction,
} from '@/types'

export async function getActiveOperators() {
  const { data } = await api.get<Operator[]>('/operators', { params: { status: 'ACTIVE' } })
  return data
}

export async function purchaseRecharge(input: RechargeRequest, idempotencyKey: string) {
  const { data } = await api.post<Transaction>('/transactions/recharge', input, {
    headers: { 'Idempotency-Key': idempotencyKey },
  })
  return data
}

export async function getActivePackages(operatorId: number) {
  const { data } = await api.get<Package[]>('/packages', {
    params: { status: 'ACTIVE', operatorId },
  })
  return data
}

export async function purchasePackage(input: PackagePurchaseRequest, idempotencyKey: string) {
  const { data } = await api.post<Transaction>('/transactions/package', input, {
    headers: { 'Idempotency-Key': idempotencyKey },
  })
  return data
}
