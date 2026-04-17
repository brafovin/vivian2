interface PanelProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export function Panel({ children, className = '', glow = false }: PanelProps) {
  return (
    <div
      className={`bg-jjk-panel border border-jjk-border rounded-lg p-4 ${glow ? 'ce-glow' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
