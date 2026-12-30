import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { generateBulkUuids, generateShortId } from '../../utils/uuid';
import { Button } from '../ui/Button';
import { CodeEditor } from '../ui/CodeEditor';
import { CopyButton } from '../ui/CopyButton';
import { Panel } from '../ui/Panel';
import { SegmentedControl } from '../ui/SegmentedControl';
import { Switch } from '../ui/Switch';

export function UuidGeneratorTool() {
  const [kind, setKind] = useState<'uuid' | 'short'>('uuid');
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [noHyphens, setNoHyphens] = useState(false);
  const [values, setValues] = useState<string[]>(() => generateBulkUuids(5));

  const regenerate = (
    nextKind = kind,
    nextCount = count,
    nextUpper = uppercase,
    nextNoHyphens = noHyphens,
  ) => {
    if (nextKind === 'uuid') {
      setValues(generateBulkUuids(nextCount, { uppercase: nextUpper, noHyphens: nextNoHyphens }));
    } else {
      setValues(Array.from({ length: Math.max(1, Math.min(200, nextCount)) }, () => generateShortId(12)));
    }
  };

  const output = values.join('\n');

  return (
    <div className="stack-md">
      <div className="row-between">
        <div className="row-wrap">
          <SegmentedControl
            ariaLabel="Identifier format"
            value={kind}
            onChange={(value) => {
              setKind(value);
              regenerate(value, count, uppercase, noHyphens);
            }}
            options={[
              { value: 'uuid', label: 'UUID v4' },
              { value: 'short', label: 'Short ID (12 chars)' },
            ]}
          />
          <label className="row" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
            Count
            <input
              aria-label="Number of identifiers"
              className="input"
              type="number"
              min={1}
              max={200}
              value={count}
              style={{ width: 82 }}
              onChange={(event) => {
                const next = Number(event.target.value) || 1;
                setCount(next);
                regenerate(kind, next, uppercase, noHyphens);
              }}
            />
          </label>
          {kind === 'uuid' ? (
            <>
              <Switch
                id="uuid-upper"
                label="Uppercase"
                checked={uppercase}
                onChange={(next) => {
                  setUppercase(next);
                  regenerate(kind, count, next, noHyphens);
                }}
              />
              <Switch
                id="uuid-hyphens"
                label="Remove hyphens"
                checked={noHyphens}
                onChange={(next) => {
                  setNoHyphens(next);
                  regenerate(kind, count, uppercase, next);
                }}
              />
            </>
          ) : null}
        </div>
        <Button
          variant="primary"
          size="sm"
          icon={<RefreshCw size={14} />}
          onClick={() => regenerate()}
        >
          Generate
        </Button>
      </div>

      <Panel title={`${values.length} Generated IDs`} actions={<CopyButton value={output} label="Copy all" />}>
        <CodeEditor aria-label="Generated identifiers" value={output} readOnly style={{ minHeight: 240 }} />
      </Panel>
    </div>
  );
}
