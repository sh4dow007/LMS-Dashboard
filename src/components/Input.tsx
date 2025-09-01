import { cn } from '../lib/cn'
import React from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement> & { leftIcon?: React.ReactNode }

export default function Input({ className, leftIcon, ...props }: Props) {
  return (
    <div className={cn('relative', className)}>
      {leftIcon && <div className="absolute left-3 top-1/2 -translate-y-1/2 opacity-60">{leftIcon}</div>}
      <input
        className={cn('w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400', leftIcon && 'pl-9')}
        {...props}
      />
    </div>
  )
}
