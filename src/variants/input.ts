import { type VariantProps, cva } from 'class-variance-authority'

export const variants = cva(
  'flex w-full rounded-md border border-muted/70 bg-transparent px-3 py-1 placeholder:text-muted file:border-0 file:font-medium file:rounded-lg file:mr-2 file:px-3 file:py-1 hover:file:cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-fg disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'text-fg bg-transparent file:text-bg file:bg-fg',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export type InputVariants = VariantProps<typeof variants>
