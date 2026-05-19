import { Card } from '@/components/ui/card'

import { useTodo } from '@/hooks/useTodo'

export function TodoStats() {

  const { todos } = useTodo()

  const totalTodos = todos.length

  const completedTodos =
    todos.filter(
      (todo) => todo.completed
    ).length

  const pendingTodos =
    totalTodos - completedTodos

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

      <Card className="p-4">

        <p className="text-sm text-gray-500">
          Total Todos
        </p>

        <h2 className="text-3xl font-bold">
          {totalTodos}
        </h2>

      </Card>

      <Card className="p-4">

        <p className="text-sm text-gray-500">
          Completed
        </p>

        <h2 className="text-3xl font-bold text-green-600">
          {completedTodos}
        </h2>

      </Card>

      <Card className="p-4">

        <p className="text-sm text-gray-500">
          Pending
        </p>

        <h2 className="text-3xl font-bold text-orange-500">
          {pendingTodos}
        </h2>

      </Card>

    </div>
  )
}