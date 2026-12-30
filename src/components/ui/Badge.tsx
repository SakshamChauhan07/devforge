import type { ReactNode } from 'react';

export interface BadgeProps {
  tone?: 'default' | 'accent' | 'success' | 'warning' | 'danger';
  children: ReactNode;
  className?: string;
}

export function Badge({ tone = 'default', children, className = '' }: BadgeProps) {
  const toneClass = tone === 'default' ? '' : `badge-${tone}`;
  return <span className={`badge ${toneClass} ${className}`.trim()}>{children}</span>;
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="kbd">{children}</kbd>;
}
