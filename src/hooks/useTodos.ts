import { useQuery } from '@tanstack/react-query'

import { getTodos } from '@/service/todoService'

export function useTodos(
  limit: number,
  skip: number
) {
  return useQuery({
    queryKey: ['todos', limit, skip],
    queryFn: () => getTodos(limit, skip),
  })
}