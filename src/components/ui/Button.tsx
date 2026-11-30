import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'ghost' | 'danger' | 'outline';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-hover font-semibold',
  ghost: 'text-muted hover:bg-surface-2 hover:text-text font-medium',
  danger: 'bg-red-600 text-white hover:bg-red-700 font-semibold',
  outline: 'border border-border bg-surface text-text hover:bg-surface-2 font-medium',
};

export const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={`inline-flex items-center justify-center gap-2 cursor-pointer rounded-lg px-4 py-2 text-sm
      transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2
      focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100
      ${VARIANTS[variant]} ${className}`}
    {...props}
  >
    {children}
  </button>
);
