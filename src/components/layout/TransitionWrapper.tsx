import { useEffect, useState, type ReactNode } from 'react';

interface TransitionWrapperProps {
  children: ReactNode;
  screenKey: string;
}

export function TransitionWrapper({ children, screenKey }: TransitionWrapperProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, [screenKey]);

  return (
    <div className={`min-h-screen transition-opacity duration-400 ${visible ? 'opacity-100' : 'opacity-0'}`}>
      {children}
    </div>
  );
}
