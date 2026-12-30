export type Status = 'ACTIVE' | 'INACTIVE'
export type OperationType = 'RECHARGE' | 'PACKAGE' | 'INVOICE'
export type TransactionStatus = 'PENDIENTE' | 'EXITOSA' | 'FALLIDA'

export interface Operator {
  id: number
  name: string
  code: string
  status: Status
}

export interface RechargeRequest {
  operatorId: number
  phone: string
  amount: string
}

export interface Transaction {
  id: number
  reference: string
  transactionType: OperationType
  amount: string
  status: TransactionStatus
  phone: string | null
  createdAt: string
  service: { id: number; name: string }
  operator: { id: number; name: string } | null
  package: { id: number; name: string; validityDays: number } | null
  invoice: { id: number; code: string; period: string } | null
}

export interface PackagePurchaseRequest {
  packageId: number
  phone: string
}

export interface Package {
  id: number
  operatorId: number
  name: string
  price: string
  validityDays: number
  status: Status
  operator: { id: number; name: string }
}

export interface Service {
  id: number
  name: string
  description: string | null
  type: OperationType
  status: Status
}

export interface Invoice {
  id: number
  code: string
  period: string
  amount: string
  service: { id: number; name: string }
  customer: { name: string | null }
}

// ADMIN

export interface DashboardItem {
  status: TransactionStatus
  count: number
  amount: string
}

export interface Page<T> {
  data: T[]
  total: number
  page: number
  limit: number
}

export interface Customer {
  id: number
  name: string | null
  documentNumber: string | null
  phone: string | null
  _count: { transactions: number }
}
