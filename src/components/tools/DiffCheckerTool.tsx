import { useMemo, useState } from 'react';
import { SAMPLE_DIFF_LEFT, SAMPLE_DIFF_RIGHT } from '../../constants/samples';
import { computeLineDiff } from '../../utils/diff';
import { Badge } from '../ui/Badge';
import { CodeEditor } from '../ui/CodeEditor';
import { Panel } from '../ui/Panel';
import { SplitPane } from '../ui/SplitPane';

export function DiffCheckerTool() {
  const [left, setLeft] = useState(SAMPLE_DIFF_LEFT);
  const [right, setRight] = useState(SAMPLE_DIFF_RIGHT);

  const summary = useMemo(() => computeLineDiff(left, right), [left, right]);

  return (
    <div className="stack-md">
      <SplitPane
        left={
          <Panel title="Original Text">
            <CodeEditor
              aria-label="Original text"
              value={left}
              onValueChange={setLeft}
              style={{ minHeight: 200 }}
            />
          </Panel>
        }
        right={
          <Panel title="Modified Text">
            <CodeEditor
              aria-label="Modified text"
              value={right}
              onValueChange={setRight}
              style={{ minHeight: 200 }}
            />
          </Panel>
        }
      />

      <Panel
        title="Unified Line Diff"
        actions={
          <div className="row">
            <Badge tone="success">+{summary.added}</Badge>
            <Badge tone="danger">-{summary.removed}</Badge>
            <Badge>{summary.unchanged} unchanged</Badge>
          </div>
        }
      >
        <div style={{ padding: 'var(--space-2) 0', overflowX: 'auto' }}>
          {summary.lines.map((line, index) => {
            const prefix = line.kind === 'added' ? '+' : line.kind === 'removed' ? '-' : ' ';
            return (
              <div key={index} className={`diff-line diff-${line.kind}`}>
                <span style={{ color: 'var(--text-muted)' }}>{line.lineNumber}</span>
                <span>{prefix}</span>
                <span>{line.value || ' '}</span>
              </div>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}
