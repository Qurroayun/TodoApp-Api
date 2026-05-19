import { api } from './api'

import type {
  Todo,
  TodoResponse,
} from '@/types/Todo'

// GET TODO
export async function getTodos(
  limit = 10,
  skip = 0
): Promise<TodoResponse> {

  const response =
    await api.get<TodoResponse>(
      `/todos?limit=${limit}&skip=${skip}`
    )

  return response.data
}

// CREATE TODO
export async function createTodo(
  todo: string
): Promise<Todo> {

  const response =
    await api.post('/todos/add', {
      todo,
      completed: false,
      userId: 1,
    })

  return response.data
}

// UPDATE TODO
export async function updateTodo(
  id: number,
  completed: boolean
): Promise<Todo> {

  const response =
    await api.put(`/todos/${id}`, {
      completed,
    })

  return response.data
}

// DELETE TODO
export async function deleteTodo(
  id: number
) {

  const response =
    await api.delete(`/todos/${id}`)

  return response.data
}