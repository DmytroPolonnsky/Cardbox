import type { ButtonHTMLAttributes } from 'react';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  tone?: 'default' | 'danger';
}

export const IconButton = ({
  label,
  tone = 'default',
  className = '',
  children,
  ...props
}: IconButtonProps) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted
      transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary
      ${tone === 'danger' ? 'hover:bg-red-500/10 hover:text-red-500' : 'hover:bg-surface-2 hover:text-text'}
      ${className}`}
    {...props}
  >
    {children}
  </button>
);
