import { variants, type ButtonVariants } from '@variants/button'
import type { ButtonHTMLAttributes } from 'react'
import { classMerger } from '@utils/classMerger'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonVariants

/**
 * Base component for all buttons.
 * Displays a button with different variants and sizes.
 * @param props - Button properties including variant, size, and HTML attributes.
 * @returns A styled button component.
 */
export const Button = ({
  type = 'button',
  variant,
  size,
  className,
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={classMerger(variants({ variant, size }), className)}
    {...props}
  />
)
