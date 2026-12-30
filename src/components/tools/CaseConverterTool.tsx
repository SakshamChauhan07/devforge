import { useMemo, useState } from 'react';
import {
  computeTextStats,
  toCamelCase,
  toConstantCase,
  toKebabCase,
  toPascalCase,
  toSnakeCase,
  toTitleCase,
} from '../../utils/textCase';
import { Badge } from '../ui/Badge';
import { CopyButton } from '../ui/CopyButton';
import { Panel } from '../ui/Panel';

export function CaseConverterTool() {
  const [input, setInput] = useState('devForge developer productivity suite');

  const stats = useMemo(() => computeTextStats(input), [input]);
  const transforms = useMemo(
    () => [
      { label: 'camelCase', value: toCamelCase(input) },
      { label: 'PascalCase', value: toPascalCase(input) },
      { label: 'snake_case', value: toSnakeCase(input) },
      { label: 'kebab-case', value: toKebabCase(input) },
      { label: 'CONSTANT_CASE', value: toConstantCase(input) },
      { label: 'Title Case', value: toTitleCase(input) },
    ],
    [input],
  );

  return (
    <div className="stack-md">
      <Panel title="Source Text" padded>
        <textarea
          aria-label="Source text for case conversion"
          className="textarea font-mono"
          rows={4}
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <div className="row-wrap" style={{ marginTop: 'var(--space-3)' }}>
          <Badge tone="accent">{stats.words} words</Badge>
          <Badge>{stats.characters} chars</Badge>
          <Badge>{stats.charactersNoSpaces} no spaces</Badge>
          <Badge>{stats.lines} lines</Badge>
          <Badge>~{stats.readingTimeMinutes} min read</Badge>
        </div>
      </Panel>

      <div className="grid-2">
        {transforms.map((item) => (
          <Panel key={item.label} title={item.label} actions={<CopyButton value={item.value} />} padded>
            <code className="font-mono" style={{ wordBreak: 'break-word' }}>
              {item.value || '—'}
            </code>
          </Panel>
        ))}
      </div>
    </div>
  );
}
