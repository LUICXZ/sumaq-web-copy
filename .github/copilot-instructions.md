# Copilot / AI Agent Instructions for sumaq-web

Purpose: provide concise, actionable guidance so an AI coding agent can be immediately productive in this repository.

**Project Snapshot**
- **Framework:** Next.js App Router (project uses the `app/` directory).
- **Language:** TypeScript (strict mode enabled in [tsconfig.json](tsconfig.json#L1-L40)).
- **Styling:** TailwindCSS via `app/globals.css` and PostCSS (`postcss.config.mjs`).
- **Key scripts:** `npm run dev`, `npm run build`, `npm start`, `npm run lint` (see [package.json](package.json#L1-L40)).

**Where to look first**
- Layout & entry: [app/layout.tsx](app/layout.tsx#L1-L40) — shows global layout, `Navbar` and `Footer` imports and a helpful import fallback comment.
- Pages: `app/page.tsx` and subfolders (`app/nosotros`, `app/proyectos`, `app/contacto`) follow the App Router conventions.
- UI components: [components/Navbar.tsx](components/Navbar.tsx#L1-L40) and [components/Footer.tsx](components/Footer.tsx#L1-L40).
- Root metadata and config: [next.config.ts](next.config.ts#L1-L40), [tsconfig.json](tsconfig.json#L1-L40), [package.json](package.json#L1-L40).

**Important patterns & conventions (codebase-specific)**
- Path alias: imports often use the `@/` alias (configured in `tsconfig.json`). Prefer `import X from "@/components/X"` when adding or editing imports.
- App Router: files under `app/` are server components by default. Only add `"use client"` at the top of a file when the component needs client-side features (hooks, state, event handlers).
- Tailwind-first styling: components use utility classes directly in JSX. Edit `app/globals.css` or Tailwind config for global changes.
- Simple functional components: follow existing style (default exports of arrow or function components without extra wrappers). Keep changes minimal and idiomatic.

**Developer workflows / commands**
- Run development server: `npm run dev` (hot reload at http://localhost:3000).
- Build for production: `npm run build` then `npm start` to run the built app.
- Linting: `npm run lint` (project uses `eslint` + `eslint-config-next`).
- Package managers: README lists `npm`, `yarn`, `pnpm`, `bun` — CI may expect `npm` by default.

**Integration points & external expectations**
- No backend/API routes are present in the repo root — the app appears static/SSR pages only. If adding API routes, follow Next.js conventions under `app/api` or `pages/api` depending on routing approach.
- Deployment: README recommends Vercel; `next build`/`next start` are standard for other hosts.

**Common edits and examples**
- Making a client component: add `"use client"` at the top, then use React hooks. Example pattern: update interactive nav only if you need state.
- Fixing import errors in editor: `app/layout.tsx` already contains a fallback comment — if `@/components` alias fails in the editor, change to a relative import like `import Navbar from "../components/Navbar"`.

**Do not assume**
- There are no tests or CI config in the repo; do not add test frameworks or CI changes without confirming with the team.
- Do not upgrade major framework versions (Next/React) during quick fixes — keep changes small and isolated.

If anything above is unclear or you want additional rules (commit message style, code formatters, testing conventions), tell me which areas to expand and I will iterate.
