import { cva, type VariantProps } from 'class-variance-authority'

export const variants = cva(
  'inline-flex items-center justify-center rounded-lg border border-transparent text-sm font-medium hover:cursor-pointer transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-fg text-bg hover:bg-fg/90',
        outline:
          'border-accent text-fg hover:bg-fg hover:border-fg hover:text-bg',
      },
      size: {
        sm: 'px-3 py-1.5 text-xs',
        md: 'px-4 py-2 text-sm',
        lg: 'px-6 py-3 text-base',
        icon: 'p-0 size-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
)

export type ButtonVariants = VariantProps<typeof variants>
