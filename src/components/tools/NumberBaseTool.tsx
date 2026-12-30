import { useMemo, useState } from 'react';
import { convertNumberBase, type NumberBase } from '../../utils/numberBase';
import { CopyButton } from '../ui/CopyButton';
import { ErrorBanner } from '../ui/Feedback';
import { Panel } from '../ui/Panel';
import { SegmentedControl } from '../ui/SegmentedControl';

export function NumberBaseTool() {
  const [input, setInput] = useState('255');
  const [base, setBase] = useState<'2' | '8' | '10' | '16'>('10');

  const result = useMemo(() => convertNumberBase(input, Number(base) as NumberBase), [input, base]);

  return (
    <div className="stack-md">
      <Panel title="Input Value" padded>
        <div className="stack-sm">
          <SegmentedControl
            ariaLabel="Source base"
            value={base}
            onChange={setBase}
            options={[
              { value: '2', label: 'Binary (2)' },
              { value: '8', label: 'Octal (8)' },
              { value: '10', label: 'Decimal (10)' },
              { value: '16', label: 'Hex (16)' },
            ]}
          />
          <input
            aria-label="Number value"
            className="input font-mono"
            style={{ fontSize: 'var(--text-lg)' }}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Enter integer (BigInt supported)..."
          />
        </div>
      </Panel>

      {!result.valid && result.error ? <ErrorBanner message={result.error} /> : null}

      {result.valid ? (
        <div className="grid-2">
          <Panel title="Binary (Base 2)" actions={<CopyButton value={result.binary ?? ''} />} padded>
            <code className="font-mono" style={{ wordBreak: 'break-all' }}>
              {result.binary}
            </code>
          </Panel>
          <Panel title="Octal (Base 8)" actions={<CopyButton value={result.octal ?? ''} />} padded>
            <code className="font-mono" style={{ wordBreak: 'break-all' }}>
              {result.octal}
            </code>
          </Panel>
          <Panel title="Decimal (Base 10)" actions={<CopyButton value={result.decimal ?? ''} />} padded>
            <code className="font-mono" style={{ wordBreak: 'break-all' }}>
              {result.decimal}
            </code>
          </Panel>
          <Panel title="Hexadecimal (Base 16)" actions={<CopyButton value={result.hex ?? ''} />} padded>
            <code className="font-mono" style={{ wordBreak: 'break-all' }}>
              {result.hex}
            </code>
          </Panel>
        </div>
      ) : null}
    </div>
  );
}
