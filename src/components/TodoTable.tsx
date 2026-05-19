import { Trash2 } from 'lucide-react'

import type { Todo } from '@/types/Todo'

import { Button } from '@/components/ui/button'
import { Badge } from './ui/badge'

import { useTodoMutations } from '@/hooks/useTodoMutations'

interface Props {
  todos: Todo[]
}

export function TodoTable({
  todos,
}: Props) {

  const {
    updateMutation,
    deleteMutation,
  } = useTodoMutations()

  return (
    <div className="overflow-hidden rounded-xl border bg-white">

      <table className="w-full text-sm">

        {/* HEADER */}
        <thead className="bg-slate-100">

          <tr className="text-left">

            <th className="p-4 font-semibold">
              ID
            </th>
            
            <th className="p-4 font-semibold text-center">
              User ID
            </th>

            <th className="p-4 font-semibold text-center">
              Todo
            </th>

            <th className="p-4 font-semibold text-center">
              Status
            </th>

            

            <th className="p-4 font-semibold text-center">
              Action
            </th>

          </tr>

        </thead>

        {/* BODY */}
        <tbody>

          {todos.map((todo) => (

            <tr
              key={todo.id}
              className="border-t align-middle"
            >

              {/* ID */}
              <td className="p-4">
                {todo.id}
              </td>
              {/* USER ID */}
              <td className="p-4 text-center">
                {todo.userId}
              </td>
              {/* TODO */}
              <td className="p-4">
                {todo.todo}
              </td>

              {/* STATUS */}
              <td className="p-4 text-center">

                <Badge
                  variant={
                    todo.completed
                      ? 'default'
                      : 'secondary'
                  }
                >
                  {todo.completed
                    ? 'Completed'
                    : 'Pending'}
                </Badge>

              </td>

              {/* ACTION */}
              <td className="p-4">

                <div className="flex items-center justify-center gap-2">

                  <Button
                    size="sm"
                    variant="outline"
                    disabled={
                      updateMutation.isPending
                    }
                    onClick={() =>
                      updateMutation.mutate({
                        id: todo.id,
                        completed:
                          !todo.completed,
                      })
                    }
                  >
                    {todo.completed
                      ? 'Pending'
                      : 'Complete'}
                  </Button>

                  <Button
                    size="icon"
                    variant="destructive"
                    disabled={
                      deleteMutation.isPending
                    }
                    onClick={() =>
                      deleteMutation.mutate(
                        todo.id
                      )
                    }
                  >
                    <Trash2 size={18} />
                  </Button>

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  )
}