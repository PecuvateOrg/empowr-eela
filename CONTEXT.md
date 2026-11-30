# EELA by Empowr — Context

## What This Is

EELA by Empowr is Empowr CIC's session discovery and membership platform — the central hub for home education programmes across kids, adults, and family audiences.

**Status:** Live on Netlify
**Domain:** `eela.empowrcic.org`

---

## Architecture

```
src/                            Next.js app root (package.json, tsconfig.json here)
  app/
    layout.tsx                  Root layout — font, metadata, nav
    globals.css                 Tailwind entry point + @theme brand tokens
    page.tsx                    Home page (/)
    kids-space/page.tsx         Kids Space page (/kids-space)
    adults/page.tsx             Adults page (/adults)
  components/                   Reusable UI (PascalCase filenames)
  lib/
    links.ts                    All external URLs — import LINKS, never hardcode
    types.ts                    Shared TypeScript interfaces
  public/                       Static assets

planning/
  spec/                         Feature specs and MVP scope
  architecture/                 System design and tech decisions
  decisions/                    ADRs (YYYY-MM-DD-decision-title.md)

ops/                            Deployment config and scripts

CONTEXT.md                      This file
agents.md                       Agent roles and boundaries
skills.md                       Available skills and slash commands
```

---

## Key Files

| File | Purpose |
|---|---|
| `src/lib/links.ts` | ALL external URLs — never hardcode in components |
| `src/app/globals.css` | Brand tokens (`@theme`) and base styles |
| `src/app/layout.tsx` | Root layout — nav and footer |
| `../workspace-docs/empowr-eela/DEVLOG.md` | Session decisions and in-progress state — in the private hub, not this repo |

---

## Related Projects

| Project | Location | Relation |
|---|---|---|
| Empowr Main Site | `../Empowr Main Site/` | Main CIC website — links to EELA sessions |
| Empowr Dashboard | `../Empowr Dashboard/` | Internal staff dashboard |
| Empowr Heroes | `../empowr-heroes-nextjs/` | Donation platform |

## Cross-Workspace Flows

- **New page:** spec in `planning/spec/` → build in `src/` → verify in `ops/`
- **New feature with tech decision:** log ADR in `planning/decisions/` → architecture note in `planning/architecture/` → build in `src/`
- **Deploy:** confirm env vars in `ops/` → run build from `src/` → push to trigger Netlify

## File Placement

- New pages → `src/app/<route>/page.tsx`
- Reusable UI → `src/components/`
- Utilities, constants, shared types → `src/lib/`
- Static assets → `src/public/`
- Netlify functions → `src/netlify/functions/`

## Deployment

- Platform: Netlify
- Domain: eela.empowrcic.org
- Branch: main
- Base directory: src/
