import type { InputHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
};

export function Input({ error, ...props }: InputProps) {
  return (
    <input
      {...props}
      className={`w-full rounded-lg border ${error ? 'border-red-500' : 'border-border'} focus:border-primary bg-bg px-3 py-2 text-sm text-text
             transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary`}
      aria-invalid={!!error}
    />
  );
}
