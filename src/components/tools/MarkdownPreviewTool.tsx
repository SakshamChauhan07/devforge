import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { SAMPLE_MARKDOWN } from '../../constants/samples';
import { downloadTextFile } from '../../utils/browser';
import { renderMarkdownSafe } from '../../utils/markdown';
import { Button } from '../ui/Button';
import { CodeEditor } from '../ui/CodeEditor';
import { CopyButton } from '../ui/CopyButton';
import { Panel } from '../ui/Panel';
import { SplitPane } from '../ui/SplitPane';

export function MarkdownPreviewTool() {
  const [markdown, setMarkdown] = useState(SAMPLE_MARKDOWN);
  const html = useMemo(() => renderMarkdownSafe(markdown), [markdown]);

  return (
    <div className="stack-md">
      <div className="row-between">
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
          HTML is escaped before inline formatting to prevent script injection.
        </span>
        <div className="row">
          <CopyButton value={html} label="Copy HTML" />
          <Button
            size="sm"
            icon={<Download size={14} />}
            onClick={() => downloadTextFile('notes.md', markdown, 'text/markdown')}
          >
            Export .md
          </Button>
        </div>
      </div>

      <SplitPane
        left={
          <Panel title="Markdown Editor">
            <CodeEditor
              aria-label="Markdown source"
              value={markdown}
              onValueChange={setMarkdown}
              style={{ minHeight: 380 }}
            />
          </Panel>
        }
        right={
          <Panel title="Live Preview" padded>
            <div
              className="md-preview"
              style={{ minHeight: 380 }}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </Panel>
        }
      />
    </div>
  );
}
