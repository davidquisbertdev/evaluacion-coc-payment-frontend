import { api } from './api'
import type {
  Invoice,
  Operator,
  Package,
  PackagePurchaseRequest,
  RechargeRequest,
  Service,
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

export async function getInvoiceServices() {
  const { data } = await api.get<Service[]>('/services', {
    params: { status: 'ACTIVE', type: 'INVOICE' },
  })
  return data
}

export async function getPendingInvoices(code: string, serviceId: number) {
  const { data } = await api.get<Invoice[]>(`/invoices/${encodeURIComponent(code)}`, {
    params: { serviceId },
  })
  return data
}

export async function payInvoice(invoiceId: number, idempotencyKey: string) {
  const { data } = await api.post<Transaction>(
    '/transactions/invoice',
    { invoiceId },
    { headers: { 'Idempotency-Key': idempotencyKey } },
  )
  return data
}

export async function getTransaction(reference: string) {
  const { data } = await api.get<Transaction>(
    `/transactions/reference/${encodeURIComponent(reference)}`,
  )
  return data
}
