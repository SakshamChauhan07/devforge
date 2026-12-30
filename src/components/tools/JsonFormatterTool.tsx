import { useMemo, useState } from 'react';
import { Minimize2, Sparkles, Trash2 } from 'lucide-react';
import { SAMPLE_JSON } from '../../constants/samples';
import { processJson } from '../../utils/json';
import { formatBytes } from '../../utils/browser';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { CodeEditor } from '../ui/CodeEditor';
import { CopyButton } from '../ui/CopyButton';
import { ErrorBanner } from '../ui/Feedback';
import { Panel } from '../ui/Panel';
import { SegmentedControl } from '../ui/SegmentedControl';
import { SplitPane } from '../ui/SplitPane';
import { Switch } from '../ui/Switch';

export function JsonFormatterTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState<'2' | '4'>('2');
  const [minify, setMinify] = useState(false);
  const [sortKeys, setSortKeys] = useState(false);

  const result = useMemo(
    () => processJson(input, { indent: Number(indent), sortKeys, minify }),
    [input, indent, sortKeys, minify],
  );

  return (
    <div className="stack-md">
      <div className="row-between">
        <div className="row-wrap">
          <SegmentedControl
            ariaLabel="Indentation size"
            value={indent}
            onChange={(value) => {
              setMinify(false);
              setIndent(value);
            }}
            options={[
              { value: '2', label: '2 spaces' },
              { value: '4', label: '4 spaces' },
            ]}
          />
          <Switch id="json-minify" label="Minify" checked={minify} onChange={setMinify} />
          <Switch id="json-sort" label="Sort keys" checked={sortKeys} onChange={setSortKeys} />
        </div>
        <div className="row-wrap">
          <Button size="sm" icon={<Sparkles size={14} />} onClick={() => setInput(SAMPLE_JSON)}>
            Sample
          </Button>
          <Button
            size="sm"
            variant="ghost"
            icon={<Minimize2 size={14} />}
            onClick={() => setMinify((prev) => !prev)}
          >
            {minify ? 'Prettify' : 'Compact'}
          </Button>
          <Button size="sm" variant="ghost" icon={<Trash2 size={14} />} onClick={() => setInput('')}>
            Clear
          </Button>
        </div>
      </div>

      {!result.valid && result.error ? <ErrorBanner message={`JSON Error: ${result.error}`} /> : null}

      <SplitPane
        left={
          <Panel title="Input JSON">
            <CodeEditor
              aria-label="Input JSON"
              value={input}
              onValueChange={setInput}
              placeholder="Paste raw JSON here..."
            />
          </Panel>
        }
        right={
          <Panel
            title={
              <>
                <span>Formatted Output</span>
                {result.stats ? <Badge tone="success">Valid {result.stats.type}</Badge> : null}
              </>
            }
            actions={<CopyButton value={result.formatted} />}
          >
            <CodeEditor
              aria-label="Formatted JSON output"
              value={result.formatted}
              readOnly
              placeholder="Formatted output appears here..."
            />
          </Panel>
        }
      />

      {result.stats ? (
        <div className="row-wrap">
          <Badge tone="accent">{result.stats.keys} keys</Badge>
          <Badge>Depth {result.stats.maxDepth}</Badge>
          <Badge>{formatBytes(result.stats.byteSize)}</Badge>
        </div>
      ) : null}
    </div>
  );
}
