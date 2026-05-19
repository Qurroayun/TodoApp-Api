import { useState } from 'react'

import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

import { useTodoMutations } from '@/hooks/useTodoMutations'

export function TodoForm() {
  const [open, setOpen] = useState(false)
  const [todo, setTodo] = useState('')

  const { createMutation } = useTodoMutations()

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault()

    if (!todo.trim()) return

    createMutation.mutate(todo, {
      onSuccess: () => {
        setTodo('')
        setOpen(false)
      },
    })
  }

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <DialogTrigger asChild>
        <Button>
          <Plus size={18} />
          Add Todo
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Add New Todo
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <Input
            value={todo}
            placeholder="Write your todo..."
            onChange={(e) =>
              setTodo(e.target.value)
            }
          />

          <Button
            type="submit"
            className="w-full"
            disabled={
              createMutation.isPending ||
              !todo.trim()
            }
          >
            {createMutation.isPending
              ? 'Adding...'
              : 'Save Todo'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}