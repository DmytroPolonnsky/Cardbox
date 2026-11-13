interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  type?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
  className?: string;
}

export const Button = ({ children, type = 'button', className = '', ...props }: ButtonProps) => (
  <button
    type={type}
    className={`${className} cursor-pointer rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-primary-hover active:scale-95`}
    {...props}
  >
    {children}
  </button>
);
