import { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { buildUrlFromParams, parseUrlDetails, type UrlParamEntry } from '../../utils/url';
import { Button } from '../ui/Button';
import { CopyButton } from '../ui/CopyButton';
import { ErrorBanner } from '../ui/Feedback';
import { IconButton } from '../ui/IconButton';
import { Panel } from '../ui/Panel';

const INITIAL_URL = 'https://api.example.com/v1/search?q=devforge&page=2&sort=stars#results';

export function UrlParserTool() {
  const [rawUrl, setRawUrl] = useState(INITIAL_URL);

  const info = useMemo(() => parseUrlDetails(rawUrl), [rawUrl]);

  const updateParams = (nextParams: UrlParamEntry[]) => {
    const originPath = info.protocol && info.host ? `${info.protocol}//${info.host}${info.pathname}${info.hash}` : rawUrl;
    setRawUrl(buildUrlFromParams(originPath, nextParams));
  };

  const handleParamChange = (index: number, field: 'key' | 'value', nextVal: string) => {
    const updated = info.params.map((item, idx) =>
      idx === index ? { ...item, [field]: nextVal } : item,
    );
    updateParams(updated);
  };

  const addParam = () => {
    updateParams([...info.params, { key: `param${info.params.length + 1}`, value: '' }]);
  };

  const removeParam = (index: number) => {
    updateParams(info.params.filter((_, idx) => idx !== index));
  };

  return (
    <div className="stack-md">
      <Panel title="URL Input" actions={<CopyButton value={rawUrl} label="Copy URL" />} padded>
        <input
          aria-label="URL input"
          className="input font-mono"
          value={rawUrl}
          onChange={(event) => setRawUrl(event.target.value)}
          placeholder="https://example.com/path?key=value"
        />
      </Panel>

      {info.error ? <ErrorBanner message={info.error} /> : null}

      {!info.error && info.protocol ? (
        <>
          <div className="grid-3">
            <Panel title="Protocol" padded>
              <code className="font-mono">{info.protocol}</code>
            </Panel>
            <Panel title="Host" padded>
              <code className="font-mono">{info.host}</code>
            </Panel>
            <Panel title="Pathname & Hash" padded>
              <code className="font-mono">
                {info.pathname}
                {info.hash}
              </code>
            </Panel>
          </div>

          <Panel
            title={`Query Parameters (${info.params.length})`}
            actions={
              <Button size="sm" icon={<Plus size={14} />} onClick={addParam}>
                Add param
              </Button>
            }
            padded
          >
            {info.params.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
                No query parameters found. Add one to build a query string.
              </p>
            ) : (
              <div className="stack-sm">
                {info.params.map((entry, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1.5fr auto',
                      gap: 'var(--space-2)',
                      alignItems: 'center',
                    }}
                  >
                    <input
                      aria-label={`Query key ${idx + 1}`}
                      className="input font-mono"
                      value={entry.key}
                      onChange={(event) => handleParamChange(idx, 'key', event.target.value)}
                    />
                    <input
                      aria-label={`Query value ${idx + 1}`}
                      className="input font-mono"
                      value={entry.value}
                      onChange={(event) => handleParamChange(idx, 'value', event.target.value)}
                    />
                    <IconButton label="Remove parameter" onClick={() => removeParam(idx)}>
                      <Trash2 size={15} />
                    </IconButton>
                  </div>
                ))}
              </div>
            )}
          </Panel>
        </>
      ) : null}
    </div>
  );
}
