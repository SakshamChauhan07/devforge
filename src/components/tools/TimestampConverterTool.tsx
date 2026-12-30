import { useMemo, useState } from 'react';
import { Clock } from 'lucide-react';
import { parseTimestamp } from '../../utils/timestamp';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { CopyButton } from '../ui/CopyButton';
import { ErrorBanner } from '../ui/Feedback';
import { Panel } from '../ui/Panel';

export function TimestampConverterTool() {
  const [input, setInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const result = useMemo(() => parseTimestamp(input), [input]);

  const setNow = () => setInput(String(Math.floor(Date.now() / 1000)));

  return (
    <div className="stack-md">
      <Panel
        title="Unix Timestamp (s / ms) or ISO Date"
        actions={
          <Button size="sm" icon={<Clock size={14} />} onClick={setNow}>
            Now
          </Button>
        }
        padded
      >
        <input
          aria-label="Timestamp input"
          className="input font-mono"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="1767052800 or 2026-12-30T00:00:00Z"
        />
      </Panel>

      {!result.valid && result.error ? <ErrorBanner message={result.error} /> : null}

      {result.valid ? (
        <>
          <div className="row-wrap">
            <Badge tone="accent">{result.relative}</Badge>
          </div>
          <div className="grid-2">
            <Panel title="Unix (seconds)" actions={<CopyButton value={String(result.unixSeconds)} />} padded>
              <code className="font-mono">{result.unixSeconds}</code>
            </Panel>
            <Panel title="Unix (milliseconds)" actions={<CopyButton value={String(result.unixMillis)} />} padded>
              <code className="font-mono">{result.unixMillis}</code>
            </Panel>
            <Panel title="ISO 8601" actions={<CopyButton value={result.iso ?? ''} />} padded>
              <code className="font-mono">{result.iso}</code>
            </Panel>
            <Panel title="UTC String" actions={<CopyButton value={result.utc ?? ''} />} padded>
              <code className="font-mono">{result.utc}</code>
            </Panel>
          </div>
          <Panel title="Local Timezone" actions={<CopyButton value={result.local ?? ''} />} padded>
            <code className="font-mono">{result.local}</code>
          </Panel>
        </>
      ) : null}
    </div>
  );
}
