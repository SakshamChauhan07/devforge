import { useMemo, useState } from 'react';
import { Download, Plus, Search, Trash2 } from 'lucide-react';
import { STORAGE_KEYS } from '../../constants/navigation';
import { DEFAULT_SNIPPETS } from '../../constants/samples';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useToast } from '../../hooks/useToast';
import type { CodeSnippet } from '../../types/app';
import { downloadTextFile } from '../../utils/browser';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { CodeEditor } from '../ui/CodeEditor';
import { CopyButton } from '../ui/CopyButton';
import { EmptyState } from '../ui/Feedback';
import { IconButton } from '../ui/IconButton';
import { Panel } from '../ui/Panel';

export function SnippetManagerTool() {
  const [snippets, setSnippets] = useLocalStorage<CodeSnippet[]>(
    STORAGE_KEYS.snippets,
    DEFAULT_SNIPPETS,
  );
  const [selectedId, setSelectedId] = useState<string>(snippets[0]?.id ?? '');
  const [query, setQuery] = useState('');
  const { pushToast } = useToast();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return snippets;
    return snippets.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.language.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [snippets, query]);

  const active = snippets.find((item) => item.id === selectedId) ?? filtered[0] ?? null;

  const createSnippet = () => {
    const created: CodeSnippet = {
      id: `snip-${Date.now()}`,
      title: 'Untitled Snippet',
      language: 'typescript',
      tags: ['draft'],
      content: '// Write reusable code here\n',
      updatedAt: Date.now(),
    };
    setSnippets((prev) => [created, ...prev]);
    setSelectedId(created.id);
    pushToast('Created new snippet', 'success');
  };

  const updateActive = (patch: Partial<CodeSnippet>) => {
    if (!active) return;
    setSnippets((prev) =>
      prev.map((item) =>
        item.id === active.id ? { ...item, ...patch, updatedAt: Date.now() } : item,
      ),
    );
  };

  const deleteActive = () => {
    if (!active) return;
    setSnippets((prev) => prev.filter((item) => item.id !== active.id));
    setSelectedId('');
    pushToast('Snippet removed', 'info');
  };

  return (
    <div className="split-pane" style={{ gridTemplateColumns: 'minmax(240px, 0.9fr) 2fr' }}>
      <Panel
        title={`Snippets (${filtered.length})`}
        actions={
          <div className="row">
            <IconButton
              label="Export snippets JSON"
              onClick={() =>
                downloadTextFile('devforge-snippets.json', JSON.stringify(snippets, null, 2), 'application/json')
              }
            >
              <Download size={14} />
            </IconButton>
            <Button size="sm" variant="primary" icon={<Plus size={14} />} onClick={createSnippet}>
              New
            </Button>
          </div>
        }
        padded
      >
        <div className="stack-sm">
          <div style={{ position: 'relative' }}>
            <Search
              size={14}
              color="var(--text-muted)"
              style={{ position: 'absolute', left: 10, top: 10 }}
            />
            <input
              aria-label="Search snippets"
              className="input"
              style={{ paddingLeft: 32 }}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter title or tag..."
            />
          </div>

          {filtered.length === 0 ? (
            <EmptyState title="No matching snippets" description="Try another search or create one." />
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${active?.id === item.id ? 'active' : ''}`}
                style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4, padding: 10 }}
                onClick={() => setSelectedId(item.id)}
              >
                <strong style={{ fontSize: 'var(--text-sm)' }}>{item.title}</strong>
                <div className="row-wrap">
                  <Badge tone="accent">{item.language}</Badge>
                  {item.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag}>#{tag}</Badge>
                  ))}
                </div>
              </button>
            ))
          )}
        </div>
      </Panel>

      <Panel
        title={active ? active.title : 'Editor'}
        actions={
          active ? (
            <div className="row">
              <CopyButton value={active.content} />
              <Button size="sm" variant="danger" icon={<Trash2 size={14} />} onClick={deleteActive}>
                Delete
              </Button>
            </div>
          ) : null
        }
      >
        {active ? (
          <div>
            <div className="grid-2" style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--border-subtle)' }}>
              <input
                aria-label="Snippet title"
                className="input"
                value={active.title}
                onChange={(event) => updateActive({ title: event.target.value })}
                placeholder="Snippet title"
              />
              <div className="row">
                <input
                  aria-label="Snippet language"
                  className="input"
                  value={active.language}
                  onChange={(event) => updateActive({ language: event.target.value })}
                  placeholder="language"
                />
                <input
                  aria-label="Snippet tags"
                  className="input"
                  value={active.tags.join(', ')}
                  onChange={(event) =>
                    updateActive({
                      tags: event.target.value
                        .split(',')
                        .map((tag) => tag.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="tags, comma, separated"
                />
              </div>
            </div>
            <CodeEditor
              aria-label="Snippet code"
              value={active.content}
              onValueChange={(content) => updateActive({ content })}
              style={{ minHeight: 340 }}
            />
          </div>
        ) : (
          <EmptyState
            title="Select or create a snippet"
            action={
              <Button variant="primary" size="sm" onClick={createSnippet}>
                Create snippet
              </Button>
            }
          />
        )}
      </Panel>
    </div>
  );
}
