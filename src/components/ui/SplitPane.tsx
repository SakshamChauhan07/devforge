import type { ReactNode } from 'react';

export function SplitPane({
  left,
  right,
  className = '',
}: {
  left: ReactNode;
  right: ReactNode;
  className?: string;
}) {
  return (
    <div className={`split-pane ${className}`.trim()}>
      <div className="stack-sm">{left}</div>
      <div className="stack-sm">{right}</div>
    </div>
  );
}
