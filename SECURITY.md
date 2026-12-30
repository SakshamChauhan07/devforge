# Security & Privacy Policy

## Local-First Privacy

DevForge runs entirely in your browser:

- **No backend servers:** Inputs such as JSON payloads, JWT tokens, passwords, and hashes are never transmitted over the network.
- **No analytics or tracking:** DevForge collects zero telemetry or cookies.
- **Browser APIs only:** Cryptographic hashes and random passwords use the browser's built-in `Web Crypto API` (`crypto.subtle` and `crypto.getRandomValues`).

## XSS Protection

- The Markdown Live Preview escapes all raw HTML characters (`&`, `<`, `>`, `"`, `'`) prior to applying inline Markdown formatting.
- Links in Markdown preview only allow `http://`, `https://`, `mailto:`, and `#` schemes.

## Reporting a Vulnerability

If you discover a security issue in DevForge, please open a private security advisory or issue on [GitHub](https://github.com/SakshamChauhan07/devforge/issues) with reproduction steps.
