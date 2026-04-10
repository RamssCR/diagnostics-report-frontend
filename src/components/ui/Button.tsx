import { variants, type ButtonVariants } from '@variants/button'
import type { ButtonHTMLAttributes } from 'react'
import { classMerger } from '@utils/classMerger'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonVariants & {
    asChild?: boolean
  }

/**
 * Base component for all buttons.
 * Displays a button with different variants and sizes.
 * @param props - Button properties including variant, size, and HTML attributes.
 * @returns A styled button component.
 */
export const Button = ({
  variant,
  size,
  className,
  type = 'button',
  asChild = false,
  ...props
}: ButtonProps) => {
  const Component = asChild ? 'span' : 'button'

  return (
    <Component
      type={type}
      className={classMerger(variants({ variant, size }), className)}
      {...props}
    />
  )
}
