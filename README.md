# PIXELFORGE — Creative Coding Studio

A Next.js static-export playground for HTML, CSS and JavaScript.

## Features

- HTML, CSS and JavaScript editors with line numbers and tab indentation
- Sandboxed iframe preview with desktop/tablet/mobile widths
- Console messages and runtime error display
- Template gallery (studio landing page, SaaS landing page, login UI, motion cards)
- Effect Lab with reusable CSS snippets
- Local autosave, project naming, import HTML/CSS/JS and ZIP export
- Responsive layout and reduced-motion support

## Requirements

- Node.js 20.9+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
```

The project uses `output: "export"` and emits a static site into `out/`, suitable for static hosting when the host supports serving exported Next.js assets.

## EdgeOne Pages deployment

1. Upload the project to your build environment.
2. Build command: `npm run build`
3. Output directory: `out`
4. Build environment: Node.js 20.9 or newer.

This ZIP has not been deployed to EdgeOne Pages. Verify the production build and hosting settings before treating deployment as complete.

## Security notes

User code runs in a sandboxed iframe with scripts, forms, modals, and popups enabled for playground compatibility. It is not a full security boundary against every possible browser exploit; do not use this as a public multi-tenant execution service without additional isolation and review. No code is sent to a server by this starter; autosave is browser-local.

## Current scope

- HTML/CSS/JS only. This does not run Node.js, npm packages, React or server-side code inside the preview.
- Console captures console.log/warn/error and common runtime errors.
- External font imports in templates require internet access in the preview.
