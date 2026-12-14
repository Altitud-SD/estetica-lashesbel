import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'gold' | 'outline';
}

export function Button({
  variant = 'primary',
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all cursor-pointer disabled:opacity-50',
        variant === 'primary' &&
          'bg-gradient-emerald text-ivory hover:brightness-110',
        variant === 'gold' &&
          'bg-gradient-gold text-emerald-night font-semibold hover:brightness-105',
        variant === 'outline' &&
          'border border-gold-dark text-emerald-deep hover:bg-gold-tint',
        className,
      )}
      {...props}
    />
  );
}
