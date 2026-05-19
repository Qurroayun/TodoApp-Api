import { useState } from 'react'

import {
  Pencil,
  Trash2,
} from 'lucide-react'

import type { Todo } from '@/types/Todo'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

import { useTodo } from '@/hooks/useTodo'

interface Props {
  todo: Todo
}

export function TodoItem({
  todo,
}: Props) {

  const {
    deleteTodo,
    toggleTodo,
    editTodo,
  } = useTodo()

  // dialog state
  const [open, setOpen] =
    useState(false)

  // input state
  const [title, setTitle] =
    useState(todo.title)

  const handleEdit = () => {

    if (!title.trim()) return

    editTodo(todo.id, title)

    // close dialog
    setOpen(false)
  }

  return (
    <div className="flex items-center justify-between rounded-xl border bg-white p-4">

      {/* LEFT */}
      <div className="flex items-center gap-3">

        <Checkbox
          checked={todo.completed}
          onCheckedChange={() =>
            toggleTodo(todo.id)
          }
         className="rounded-2xl
                border-black
                data-[state=checked]:bg-blue-600
                data-[state=checked]:border-blue-600
                data-[state=checked]:text-white
            "
        />

        <p
          className={
            todo.completed
              ? 'line-through text-green-400'
              : ''
          }
        >
          {todo.title}
        </p>

      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2">

        <Dialog
          open={open}
          onOpenChange={setOpen}
        >

          <DialogTrigger asChild>

            <Button
              variant="outline"
              size="icon"
            >
              <Pencil size={18} />
            </Button>

          </DialogTrigger>

          <DialogContent>

            <DialogHeader>

              <DialogTitle>
                Edit Todo
              </DialogTitle>

            </DialogHeader>

            <div className="space-y-4">

              <Input
                value={title}
                onChange={(e) =>
                  setTitle(
                    e.target.value
                  )
                }
              />

              <Button
                className="w-full"
                onClick={handleEdit}
              >
                Save Changes
              </Button>

            </div>

          </DialogContent>

        </Dialog>

        <Button
          variant="destructive"
          size="icon"
          onClick={() =>
            deleteTodo(todo.id)
          }
        >
          <Trash2 size={18} />
        </Button>

      </div>

    </div>
  )
}