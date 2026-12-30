import { useMemo, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { decodeBase64, encodeBase64 } from '../../utils/base64';
import { Button } from '../ui/Button';
import { CodeEditor } from '../ui/CodeEditor';
import { CopyButton } from '../ui/CopyButton';
import { ErrorBanner } from '../ui/Feedback';
import { Panel } from '../ui/Panel';
import { SegmentedControl } from '../ui/SegmentedControl';
import { SplitPane } from '../ui/SplitPane';
import { Switch } from '../ui/Switch';

export function Base64Tool() {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [input, setInput] = useState('Hello, DevForge! UTF-8 ready: 🚀');
  const [urlSafe, setUrlSafe] = useState(false);

  const result = useMemo(
    () => (mode === 'encode' ? encodeBase64(input, urlSafe) : decodeBase64(input)),
    [mode, input, urlSafe],
  );

  const swap = () => {
    if (!result.error) {
      setInput(result.output);
      setMode((prev) => (prev === 'encode' ? 'decode' : 'encode'));
    }
  };

  return (
    <div className="stack-md">
      <div className="row-between">
        <div className="row-wrap">
          <SegmentedControl
            ariaLabel="Base64 mode"
            value={mode}
            onChange={setMode}
            options={[
              { value: 'encode', label: 'Encode' },
              { value: 'decode', label: 'Decode' },
            ]}
          />
          {mode === 'encode' ? (
            <Switch id="b64-urlsafe" label="URL-safe" checked={urlSafe} onChange={setUrlSafe} />
          ) : null}
        </div>
        <Button size="sm" icon={<ArrowLeftRight size={14} />} onClick={swap}>
          Swap
        </Button>
      </div>

      {result.error ? <ErrorBanner message={result.error} /> : null}

      <SplitPane
        left={
          <Panel title={mode === 'encode' ? 'Plain Text (UTF-8)' : 'Base64 String'}>
            <CodeEditor aria-label="Base64 input" value={input} onValueChange={setInput} />
          </Panel>
        }
        right={
          <Panel
            title={mode === 'encode' ? 'Base64 Output' : 'Decoded Text'}
            actions={<CopyButton value={result.output} />}
          >
            <CodeEditor aria-label="Base64 output" value={result.output} readOnly />
          </Panel>
        }
      />
    </div>
  );
}
