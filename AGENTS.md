# Repository Guidelines

## Project Structure & Module Organization
- `chromium/`, `firefox/`: Browser-specific extension packages (manifest, icons, `_locales/`, `src/`).
- `chromium/src/`, `firefox/src/`: Background and content scripts.
- `scripts/`: Node utilities (e.g., `validate-manifest.js`).
- `store-assets/`: Assets for store listings.
- Root files: `README.md`, `PRIVACY.md`, `CONTRIBUTING.md`, `package.json`.

Example layout:
```
gitswap/
├─ chromium/manifest.json
├─ firefox/manifest.json
├─ scripts/validate-manifest.js
```

## Build, Test, and Development Commands
- `npm run validate`: Validate manifests for Chrome and Firefox.
- `npm run build`: Clean and copy assets into `dist/`.
- `npm run package`: Build and zip both targets under `dist/`.
- `npm test`: Manual testing note; see `test-urls.md`.
- Dev loading:
  - Chrome: `chrome://extensions` → Load unpacked → `chromium/`.
  - Firefox: `about:debugging` → This Firefox → Load Temporary Add-on → select `firefox/manifest.json`.

## Coding Style & Naming Conventions
- Language: JavaScript (ES2019+ compatible with MV3/MV2).
- Indentation: 2 spaces; no tabs.
- Filenames: lowercase with dashes for static assets, `camelCase.js` for scripts if split.
- Avoid new dependencies; keep scripts vanilla.
- No minification required; keep code readable.

## Testing Guidelines
- Framework: None; rely on manifest validation + manual URL cases in `test-urls.md`.
- Aim to cover: swapping repo ↔ Pages, user/organization sites, same-tab navigation.
- Run: `npm run validate` then test URLs in both browsers.
- Report issues with exact URL, expected vs actual, and console logs.

## Commit & Pull Request Guidelines
- Commits: Conventional Commits (e.g., `feat: add swap for org pages`, `fix: handle www subdomain`).
- PRs should include:
  - Clear description and linked issue.
  - Screenshots or short GIFs for UI-visible changes.
  - Notes on testing (browsers, URLs tried).

## Security & Configuration Tips
- Keep permissions minimal: `activeTab`, `storage` only.
- Validate icons, locales, and background/content script paths against manifests.
- Do not include secrets or telemetry.

## Agent-Specific Instructions
- Respect this guide for files under the whole repo tree.
- Prefer editing files within corresponding browser folders (`chromium/` or `firefox/`).
- Do not push directly; open a PR for review.
