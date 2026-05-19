import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'

import { createTodo, updateTodo, deleteTodo } from '@/service/todoService'

export function useTodoMutations() {
  const queryClient = useQueryClient()

  const createMutation = useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['todos'],
      })
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      completed,
    }: {
      id: number
      completed: boolean
    }) =>
      updateTodo(id, completed),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['todos'],
      })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['todos'],
      })
    },
  })

  return {
    createMutation,
    updateMutation,
    deleteMutation,
  }
}