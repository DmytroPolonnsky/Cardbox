import type { TextareaHTMLAttributes } from 'react';

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  error?: string;
};

export function Textarea({ error, className = '', ...props }: TextareaProps) {
  return (
    <textarea
      {...props}
      aria-invalid={!!error}
      className={`w-full resize-y rounded-lg border ${error ? 'border-red-500' : 'border-border'} bg-bg px-3.5 py-2.5
        text-sm leading-relaxed text-text transition-all duration-150 placeholder:text-muted/70
        focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary ${className}`}
    />
  );
}
