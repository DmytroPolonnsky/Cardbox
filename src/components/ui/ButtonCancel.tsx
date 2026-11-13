interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  type?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
  className?: string;
}

export const ButtonCancel = ({
  children,
  type = 'button',
  className = '',
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={`${className} rounded-lg px-4 py-2 text-sm font-medium text-muted transition-colors duration-150 hover:bg-surface-2 hover:text-text active:scale-95`}
    {...props}
  >
    {children}
  </button>
);
