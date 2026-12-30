# DevForge Architecture

DevForge follows a clean, layered client-side architecture with zero backend dependencies.

## Directory Structure

```text
src/
├── components/
│   ├── shell/      # Sidebar, TopBar, CommandPalette, Dashboard, Settings, ErrorBoundary
│   ├── tools/      # 18 interactive tool views (lazy-loaded per route)
│   └── ui/         # Reusable primitives (Button, Panel, CodeEditor, CopyButton, etc.)
├── constants/      # Categories, storage keys, sample payloads, hotkey map
├── data/           # Tool metadata registry and lazy component mapping
├── hooks/          # Custom hooks (localStorage, debounce, shortcuts, toast, history)
├── styles/         # Reset, tokens, dark/light themes, accent palettes, layout, print
├── test/           # Vitest global setup
├── types/          # Shared TypeScript definitions
└── utils/          # Pure, framework-agnostic utility engines + unit tests
```

## Key Design Decisions

- **Pure Utility Engines:** Every transformation (JSON, JWT, Diff, Cron, Markdown, Color, Base64, Hash, etc.) lives in `src/utils/` with no React dependencies, making it straightforward to unit-test and reuse.
- **Hash Routing for GitHub Pages:** Using `window.location.hash` (`#/json-formatter`) prevents 404 errors on hard refreshes under static hosting subpaths like `/devforge/`.
- **Route-Level Code Splitting:** Each tool is loaded via `React.lazy()` and isolated inside an `ErrorBoundary`, keeping initial load fast and preventing one tool's runtime error from crashing the workspace.
- **CSS Custom Properties:** All dark/light themes, accent colors, and editor font sizes are driven by root-level CSS variables with zero runtime styling library cost.
- **Local-First Persistence:** Settings, pinned tools, visit history, snippets, and Pomodoro logs are stored in namespaced `localStorage` keys (`devforge:*`) with JSON backup export and import.
