import type { Todo } from '@/types/Todo'

import {TodoItem} from "@/components/TodoItem"

interface Props {
  todos: Todo[]
}

export function TodoList({
  todos,
}: Props) {

  if (todos.length === 0) {
    return (
      <div className="text-center text-black py-10">
        No todos found
      </div>
    )
  }

  return (
    <div className="space-y-3">

      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
        />
      ))}

    </div>
  )
}