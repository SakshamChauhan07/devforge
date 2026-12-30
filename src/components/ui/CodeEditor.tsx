import type { TextareaHTMLAttributes } from 'react';

interface CodeEditorProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  value: string;
  onValueChange?: (value: string) => void;
  showLineCount?: boolean;
}

export function CodeEditor({
  value,
  onValueChange,
  showLineCount = true,
  className = '',
  spellCheck = false,
  ...rest
}: CodeEditorProps) {
  const lines = value ? value.split('\n').length : 0;

  return (
    <div>
      <textarea
        className={`code-editor ${className}`.trim()}
        value={value}
        spellCheck={spellCheck}
        autoCapitalize="off"
        autoCorrect="off"
        onChange={(event) => onValueChange?.(event.target.value)}
        {...rest}
      />
      {showLineCount ? (
        <div
          className="row-between"
          style={{
            padding: '6px 12px',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            borderTop: '1px solid var(--border-subtle)',
            background: 'var(--bg-elevated)',
          }}
        >
          <span>{lines} lines</span>
          <span>{value.length} chars</span>
        </div>
      ) : null}
    </div>
  );
}
