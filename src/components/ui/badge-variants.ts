import { cva } from 'class-variance-authority'

export const badgeVariants = cva(
  'inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-black text-white',
        secondary:
          'border-transparent bg-slate-200 text-slate-900',
        destructive:
          'border-transparent bg-red-500 text-white',
        outline:
          'text-slate-950',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)