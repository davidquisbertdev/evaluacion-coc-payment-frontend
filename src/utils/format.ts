export function formatMoney(value: string | number): string {
  const amount = Number(value).toLocaleString('es-BO', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return `Bs ${amount}`
}

export function formatDate(value: string): string {
  return new Date(value).toLocaleString('es-BO', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'America/La_Paz',
  })
}

export function formatDays(days: number): string {
  return days === 1 ? '1 día' : `${days} días`
}
