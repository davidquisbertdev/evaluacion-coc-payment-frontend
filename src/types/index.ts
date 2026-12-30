export type Status = 'ACTIVE' | 'INACTIVE'
export type OperationType = 'RECHARGE' | 'PACKAGE' | 'INVOICE'
export type TransactionStatus = 'PENDIENTE' | 'EXITOSA' | 'FALLIDA'

export interface Operator {
  id: number
  name: string
  code: string
  status: Status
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
