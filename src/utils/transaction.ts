import type { OperationType, Transaction } from '@/types'
import { formatDays, formatPeriod } from './format'

export const TYPE_LABELS: Record<OperationType, string> = {
  RECHARGE: 'Recarga',
  PACKAGE: 'Paquete',
  INVOICE: 'Factura',
}

export function getTransactionRows(t: Transaction) {
  const rows = [
    { label: 'Operación', value: TYPE_LABELS[t.transactionType] },
    { label: 'Servicio', value: t.service.name },
  ]
  if (t.operator) rows.push({ label: 'Operador', value: t.operator.name })
  if (t.package) {
    rows.push({ label: 'Paquete', value: t.package.name })
    rows.push({ label: 'Vigencia', value: formatDays(t.package.validityDays) })
  }
  if (t.invoice) {
    rows.push({ label: 'Código', value: t.invoice.code })
    rows.push({ label: 'Periodo', value: formatPeriod(t.invoice.period) })
  }
  if (t.phone) rows.push({ label: 'Celular', value: t.phone })
  return rows
}
