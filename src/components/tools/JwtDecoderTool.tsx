import { useMemo, useState } from 'react';
import { SAMPLE_JWT } from '../../constants/samples';
import { inspectJwt } from '../../utils/jwt';
import { Badge } from '../ui/Badge';
import { CodeEditor } from '../ui/CodeEditor';
import { CopyButton } from '../ui/CopyButton';
import { ErrorBanner } from '../ui/Feedback';
import { Panel } from '../ui/Panel';
import { SplitPane } from '../ui/SplitPane';

export function JwtDecoderTool() {
  const [token, setToken] = useState(SAMPLE_JWT);
  const inspected = useMemo(() => inspectJwt(token), [token]);

  const headerText = inspected.header ? JSON.stringify(inspected.header, null, 2) : '';
  const payloadText = inspected.payload ? JSON.stringify(inspected.payload, null, 2) : '';

  return (
    <div className="stack-md">
      <Panel
        title="JWT Token (decoded locally — never leaves your browser)"
        actions={
          inspected.valid && inspected.isExpired !== undefined ? (
            <Badge tone={inspected.isExpired ? 'danger' : 'success'}>
              {inspected.isExpired ? 'Expired' : 'Active'}
            </Badge>
          ) : null
        }
      >
        <CodeEditor
          aria-label="JWT token"
          value={token}
          onValueChange={setToken}
          style={{ minHeight: 120 }}
          placeholder="Paste header.payload.signature token..."
        />
      </Panel>

      {!inspected.valid && inspected.error ? <ErrorBanner message={inspected.error} /> : null}

      {inspected.valid ? (
        <>
          <SplitPane
            left={
              <Panel title="Header" actions={<CopyButton value={headerText} />}>
                <CodeEditor
                  aria-label="JWT header JSON"
                  value={headerText}
                  readOnly
                  style={{ minHeight: 200 }}
                />
              </Panel>
            }
            right={
              <Panel title="Payload" actions={<CopyButton value={payloadText} />}>
                <CodeEditor
                  aria-label="JWT payload JSON"
                  value={payloadText}
                  readOnly
                  style={{ minHeight: 200 }}
                />
              </Panel>
            }
          />
          <div className="row-wrap">
            {inspected.issuedAt ? <Badge>iat: {inspected.issuedAt}</Badge> : null}
            {inspected.expiresAt ? <Badge tone="accent">exp: {inspected.expiresAt}</Badge> : null}
          </div>
        </>
      ) : null}
    </div>
  );
}
