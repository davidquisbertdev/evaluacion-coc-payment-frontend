import axios from 'axios'

// Cliente único para hablar con el backend.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
})

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return 'No hay conexión con el servidor. Vuelve a intentarlo.'
    const message = error.response.data?.message
    if (Array.isArray(message)) return message.join('. ')
    if (error.response.status < 500 && message) return message
  }
  return 'Ocurrió un error inesperado. Vuelve a intentarlo.'
}
