import { Search } from 'lucide-react'

import { Input } from '@/components/ui/input'

interface Props {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({
  value,
  onChange,
}: Props) {
  return (
    <div className="relative">
      <Search
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <Input
        value={value}
        placeholder="Search todo..."
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="pl-10"
      />
    </div>
  )
}