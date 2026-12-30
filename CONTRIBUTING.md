# Contributing to DevForge

Thank you for your interest in contributing to **DevForge**!

## Development Workflow

1. Fork or branch from `main`.
2. Install dependencies: `npm ci`.
3. Make focused, atomic changes.
4. Run checks before opening a pull request:
   - `npm run typecheck`
   - `npm run lint`
   - `npm test`
   - `npm run build`

## Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat(scope):` new feature or developer tool
- `fix(scope):` bug fix
- `style:` design token or CSS changes
- `test(scope):` unit or component tests
- `perf(scope):` performance improvement
- `ci:` GitHub Actions or workflow updates
- `docs:` documentation updates
- `chore:` configuration or dependency maintenance

## Adding a New Tool

1. Add a pure TypeScript engine in `src/utils/<tool>.ts` (no React coupling).
2. Add unit tests in `src/utils/<tool>.test.ts`.
3. Add the UI component in `src/components/tools/<ToolName>Tool.tsx` using shared UI primitives from `src/components/ui/`.
4. Register the tool metadata in `src/data/toolRegistry.ts` and add its route ID in `src/types/tool.ts`.
5. Register the lazy import in `src/data/toolComponents.tsx`.
6. Add a component smoke test in `src/components/tools/<ToolName>Tool.test.tsx`.
