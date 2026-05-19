import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-black text-white hover:bg-black/90',

        outline:
          'border border-input bg-background hover:bg-accent',

        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',

        ghost:
          'hover:bg-accent hover:text-accent-foreground',

        destructive:
          'bg-red-500 text-white hover:bg-red-500/90',

        link:
          'text-primary underline-offset-4 hover:underline',
      },

      size: {
        default: 'h-9 px-4 py-2',
        xs: 'h-7 rounded px-2',
        sm: 'h-8 rounded-md px-3',
        lg: 'h-10 rounded-md px-8',

        icon: 'h-9 w-9',
        'icon-xs': 'h-7 w-7',
        'icon-sm': 'h-8 w-8',
        'icon-lg': 'h-10 w-10',
      },
    },

    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)