import { api } from './api'
import type { Status } from '@/types'

export function createCrud<T, Input extends object>(path: string) {
  return {
    async list(status?: Status) {
      const { data } = await api.get<T[]>(path, { params: { status } })
      return data
    },
    async create(input: Input) {
      await api.post(path, input)
    },
    async update(id: number, input: Partial<Input> & { status?: Status }) {
      await api.patch(`${path}/${id}`, input)
    },
    async remove(id: number) {
      await api.delete(`${path}/${id}`)
    },
  }
}
