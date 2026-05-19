import {
  useMemo,
  useState,
} from 'react'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

import { SearchBar } from '@/components/SearchBar'
import { TodoTable } from '@/components/TodoTable'
import { TodoForm } from '@/components/TodoForm'

import { useTodos } from '@/hooks/useTodos'

type FilterType =
  | 'all'
  | 'completed'
  | 'pending'

export function HomePage() {

  // Pagination
  const [page, setPage] =
    useState(1)

  // Search
  const [search, setSearch] =
    useState('')

  // Filter
  const [filter, setFilter] =
    useState<FilterType>('all')

  // API pagination
  const limit = 10
  const skip = (page - 1) * limit

  // Fetch todos
  const {
    data,
    isLoading,
    isError,
    error,
  } = useTodos(limit, skip)

  // Total page
  const totalPages = data
    ? Math.ceil(data.total / limit)
    : 1

  // Search + Filter
  const filteredTodos = useMemo(() => {

    return (
      data?.todos.filter((todo) => {

        // Search
        const matchSearch =
          todo.todo
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )

        // Filter
        const matchFilter =
          filter === 'all'
            ? true
            : filter === 'completed'
            ? todo.completed
            : !todo.completed

        return (
          matchSearch &&
          matchFilter
        )

      }) ?? []
    )

  }, [data, search, filter])

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <Card className="mx-auto max-w-5xl space-y-6 p-6">

        {/* Header */}
        <div>

          <h1 className="text-3xl font-bold text-black">
            Todo App API
          </h1>

          <p className="text-gray-500">
            Todo Api - Dummy Json
          </p>

        </div>

        {/* Buttons Filter dan Add */}
        <div className="flex items-center justify-between">

                        
                        <div className="flex gap-2">

                            <Button
                            variant={
                                filter === 'all'
                                ? 'default'
                                : 'outline'
                            }
                            onClick={() =>
                                setFilter('all')
                            }
                            >
                            All
                            </Button>

                            <Button
                            variant={
                                filter === 'completed'
                                ? 'default'
                                : 'outline'
                            }
                            onClick={() =>
                                setFilter('completed')
                            }
                            >
                            Completed
                            </Button>

                            <Button
                            variant={
                                filter === 'pending'
                                ? 'default'
                                : 'outline'
                            }
                            onClick={() =>
                                setFilter('pending')
                            }
                            >
                            Pending
                            </Button>

                        </div>

                        
                        <TodoForm />

            </div>

        {/* Search */}
        <SearchBar
          value={search}
          onChange={setSearch}
        />

        {/* Loading */}
        {isLoading && (
          <p className="text-gray-500">
            Loading todos...
          </p>
        )}

        {/* Error */}
        {isError && (
          <p className="text-red-500">
            {error.message}
          </p>
        )}

        {/* Table */}
        {data && (
          <>
            <TodoTable
              todos={filteredTodos}
            />

            {/* Pagination */}
            <div className="flex items-center justify-between">

              <p className="text-sm text-gray-500">
                Page {page} of {totalPages}
              </p>

              <div className="flex gap-2">

                <Button
                  variant="outline"
                  disabled={page === 1}
                  onClick={() =>
                    setPage((prev) => prev - 1)
                  }
                >
                  Previous
                </Button>

                <Button
                  disabled={
                    page === totalPages
                  }
                  onClick={() =>
                    setPage((prev) => prev + 1)
                  }
                >
                  Next
                </Button>

              </div>

            </div>
          </>
        )}

      </Card>

    </div>
  )
}