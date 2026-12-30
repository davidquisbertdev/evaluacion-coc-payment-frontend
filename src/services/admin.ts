import { api } from './api'
import type { Customer, DashboardItem, Page, Transaction } from '@/types'

export async function getDashboard() {
  const { data } = await api.get<DashboardItem[]>('/dashboard')
  return data
}

export interface TransactionFilters {
  status?: string
  type?: string
  from?: string
  to?: string
  page?: number
  limit?: number
}

export async function getTransactions(filters: TransactionFilters = {}) {
  const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value))
  const { data } = await api.get<Page<Transaction>>('/transactions', { params })
  return data
}

export async function getCustomers() {
  const { data } = await api.get<Customer[]>('/customers')
  return data
}
