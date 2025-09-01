import { cn } from '../lib/cn'
import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' }

export default function Button({ className, variant = 'primary', ...props }: Props) {
  return (
    <button
      className={cn(
        'px-4 py-2 rounded-xl font-medium transition active:translate-y-px',
        variant === 'primary' && 'bg-brand-600 text-white hover:bg-brand-700',
        variant === 'ghost' && 'bg-transparent hover:bg-gray-100 text-gray-700',
        className
      )}
      {...props}
    />
  )
}
