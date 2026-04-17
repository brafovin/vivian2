interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  const base = 'font-semibold rounded transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';
  const variants = {
    primary: 'bg-jjk-red hover:bg-jjk-red-light text-jjk-white border border-jjk-red',
    secondary: 'bg-jjk-panel hover:bg-jjk-border text-jjk-white border border-jjk-border',
    danger: 'bg-transparent hover:bg-red-900/30 text-jjk-red border border-jjk-red',
    ghost: 'bg-transparent hover:bg-white/5 text-jjk-white',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  };
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}
