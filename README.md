# DevForge — Developer Productivity Suite

[![CI](https://github.com/SakshamChauhan07/devforge/actions/workflows/ci.yml/badge.svg)](https://github.com/SakshamChauhan07/devforge/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/SakshamChauhan07/devforge/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/SakshamChauhan07/devforge/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-indigo.svg)](LICENSE)

**DevForge** is a fast, local-first suite of **18 browser-based developer utilities** built with React 19, TypeScript (strict mode), and Vite. Every transformation runs locally in your browser—no accounts, no telemetry, and no data leaves your device.

**Live demo:** https://sakshamchauhan07.github.io/devforge/

## Features

- **18 Lazy-Loaded Developer Tools** across 6 categories:
  - **Formatters & Data:** JSON Formatter & Validator, JSON to TypeScript interface generator
  - **Encoders & Security:** Base64 (UTF-8 & URL-safe), URL & Query Builder, JWT Decoder & Expiry Inspector, Hash & HMAC Generator (Web Crypto API)
  - **Generators:** UUID v4 & Short ID Generator, Password & Entropy Generator, Arbitrary-precision Number Base Converter (`BigInt`)
  - **Text & Patterns:** Regex Tester with inline highlights & capture groups, Unified LCS Text Diff Checker, Case Converter & Text Stats, XSS-safe Markdown Live Preview
  - **Time & Color:** HEX/RGB/HSL Color Converter & WCAG AA/AAA Contrast Checker, 5-field Cron Expression Explainer, Unix Timestamp & ISO Converter
  - **Productivity:** Local Snippet Manager (with tags, search, and JSON export), Focus Pomodoro Timer with session history
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Instant fuzzy jump to any tool or settings page.
- **Customizable Themes:** Dark & light modes, 4 accent palettes (Indigo, Emerald, Amber, Rose), and adjustable editor font size.
- **Pinned Tools & Recent History:** Saved automatically in `localStorage` with one-click JSON backup & restore.
- **Responsive & Accessible:** Collapsible mobile drawer, keyboard navigation, skip-to-content link, reduced-motion support, and print stylesheet.

## Tech Stack

- **UI:** React 19, TypeScript 5.7, Lucide Icons
- **Build:** Vite 6 with route-level code splitting (`React.lazy`)
- **Styling:** Semantic CSS custom properties (no runtime CSS-in-JS overhead)
- **Testing:** Vitest, jsdom, Testing Library (`@testing-library/react`)
- **Quality:** ESLint 9 flat config, Prettier, GitHub Actions CI & Pages deployment

## Getting Started

```bash
git clone https://github.com/SakshamChauhan07/devforge.git
cd devforge
npm install
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local Vite dev server |
| `npm run build` | Run TypeScript check and build production bundle to `dist/` |
| `npm run preview` | Preview the built production bundle locally |
| `npm run typecheck` | Run `tsc --noEmit` in strict mode |
| `npm run lint` | Lint TypeScript and TSX files with ESLint |
| `npm test` | Run all Vitest unit and component tests |
| `npm run format:check` | Check source formatting with Prettier |

## Documentation

- [Architecture Overview](docs/ARCHITECTURE.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Security & Privacy Policy](SECURITY.md)
- [Changelog](CHANGELOG.md)

## License

MIT © 2026 [SakshamChauhan07](https://github.com/SakshamChauhan07)
