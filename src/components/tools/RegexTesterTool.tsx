import { useMemo, useState } from 'react';
import { evaluateRegex } from '../../utils/regex';
import { Badge } from '../ui/Badge';
import { ErrorBanner } from '../ui/Feedback';
import { Panel } from '../ui/Panel';

const FLAG_OPTIONS = ['g', 'i', 'm', 's'] as const;

export function RegexTesterTool() {
  const [pattern, setPattern] = useState('([a-z0-9._%+-]+)@([a-z0-9.-]+\\.[a-z]{2,})');
  const [flags, setFlags] = useState('gi');
  const [text, setText] = useState(
    'Contact support@devforge.app or engineering@example.org for API feedback.',
  );

  const toggleFlag = (flag: string) => {
    setFlags((prev) => (prev.includes(flag) ? prev.replace(flag, '') : `${prev}${flag}`));
  };

  const result = useMemo(() => evaluateRegex(pattern, flags, text), [pattern, flags, text]);

  return (
    <div className="stack-md">
      <div className="grid-2" style={{ gridTemplateColumns: '1fr auto' }}>
        <div>
          <label className="label" htmlFor="regex-pattern">
            Pattern
          </label>
          <input
            id="regex-pattern"
            className="input font-mono"
            value={pattern}
            onChange={(event) => setPattern(event.target.value)}
            placeholder="Enter regular expression"
          />
        </div>
        <div>
          <span className="label">Flags</span>
          <div className="row">
            {FLAG_OPTIONS.map((flag) => {
              const active = flags.includes(flag);
              return (
                <button
                  key={flag}
                  type="button"
                  aria-pressed={active}
                  className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'} font-mono`}
                  onClick={() => toggleFlag(flag)}
                >
                  {flag}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {!result.valid && result.error ? <ErrorBanner message={`Regex error: ${result.error}`} /> : null}

      <Panel title="Test String">
        <textarea
          aria-label="Test string"
          className="code-editor"
          style={{ minHeight: 150 }}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </Panel>

      <Panel
        title="Highlighted Matches"
        actions={<Badge tone={result.matches.length ? 'accent' : 'default'}>{result.matches.length} matches</Badge>}
        padded
      >
        <pre
          className="font-mono"
          style={{
            margin: 0,
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            fontSize: 'var(--editor-font-size)',
            lineHeight: 1.7,
          }}
        >
          {result.segments.map((segment, index) =>
            segment.isMatch ? (
              <mark key={index} className="highlight-match">
                {segment.text}
              </mark>
            ) : (
              <span key={index}>{segment.text}</span>
            ),
          )}
        </pre>
      </Panel>

      {result.matches.length > 0 ? (
        <Panel title="Match Details & Capture Groups" padded>
          <div className="stack-sm">
            {result.matches.map((entry, idx) => (
              <div key={`${entry.index}-${idx}`} className="row-wrap" style={{ fontSize: 'var(--text-xs)' }}>
                <Badge tone="accent">#{idx + 1}</Badge>
                <span style={{ color: 'var(--text-muted)' }}>index {entry.index}</span>
                <code className="font-mono">{entry.match}</code>
                {entry.groups.map((group, groupIdx) => (
                  <Badge key={groupIdx}>
                    group {groupIdx + 1}: {group || '∅'}
                  </Badge>
                ))}
              </div>
            ))}
          </div>
        </Panel>
      ) : null}
    </div>
  );
}
