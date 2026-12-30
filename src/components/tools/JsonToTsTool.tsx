import { useMemo, useState } from 'react';
import { SAMPLE_JSON } from '../../constants/samples';
import { jsonToTypeScript } from '../../utils/jsonToTs';
import { CodeEditor } from '../ui/CodeEditor';
import { CopyButton } from '../ui/CopyButton';
import { ErrorBanner } from '../ui/Feedback';
import { Panel } from '../ui/Panel';
import { SplitPane } from '../ui/SplitPane';
import { Switch } from '../ui/Switch';

export function JsonToTsTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [rootName, setRootName] = useState('DevForgeConfig');
  const [exportTypes, setExportTypes] = useState(true);
  const [readonlyProps, setReadonlyProps] = useState(false);

  const result = useMemo(
    () => jsonToTypeScript(input, rootName, { exportTypes, readonlyProps }),
    [input, rootName, exportTypes, readonlyProps],
  );

  return (
    <div className="stack-md">
      <div className="row-between">
        <div className="row-wrap">
          <div style={{ width: 220 }}>
            <input
              aria-label="Root interface name"
              className="input"
              value={rootName}
              onChange={(event) => setRootName(event.target.value)}
              placeholder="RootObject"
            />
          </div>
          <Switch
            id="jts-export"
            label="Export interfaces"
            checked={exportTypes}
            onChange={setExportTypes}
          />
          <Switch
            id="jts-readonly"
            label="Readonly fields"
            checked={readonlyProps}
            onChange={setReadonlyProps}
          />
        </div>
      </div>

      {result.error ? <ErrorBanner message={`Invalid JSON: ${result.error}`} /> : null}

      <SplitPane
        left={
          <Panel title="Source JSON">
            <CodeEditor aria-label="Source JSON" value={input} onValueChange={setInput} />
          </Panel>
        }
        right={
          <Panel title="TypeScript Interfaces" actions={<CopyButton value={result.code} />}>
            <CodeEditor aria-label="Generated TypeScript" value={result.code} readOnly />
          </Panel>
        }
      />
    </div>
  );
}
