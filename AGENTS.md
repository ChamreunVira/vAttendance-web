# Attendance Management System

## Project overview

This is a frontend-first, static-data attendance management dashboard for HR administrators and team managers. It uses Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS 4. No backend, authentication, or persistence is connected.

## Conventions

- Read this file and the relevant installed Next.js guide in `node_modules/next/dist/docs/` before changing routing, layouts, fonts, or CSS.
- Use strict TypeScript. Avoid `any`; define domain types and component props explicitly.
- Name React components and component files in PascalCase. Use camelCase for functions, hooks, and variables.
- Keep reusable components directly in `components/`; avoid nested component folders. Routes live in `app/`, mock domain data in `data/`, and domain types in `types/`.
- Give each reusable React component its own PascalCase file named after the component (for example, `Button.tsx` and `DatePicker.tsx`); import components directly from those files instead of combining them in a shared UI module.
- Keep each route's page content and route-specific state/interaction in its own `app/.../<route>/page.tsx` (or a page-specific sibling file when the route becomes large). Do not use a generic management view driven by conditional route configuration; share focused primitives such as tables, badges, fields, and dialogs instead.
- Keep mock data separate from UI and reuse employee, department, and shift identifiers consistently. Do not add API calls, backend routes, authentication, or claims of permanent saves.
- Keep dependencies unchanged unless a concrete need justifies a new package. Use the existing Tailwind 4 CSS entry point and utility classes; keep `app/globals.css` limited to tokens and truly global rules.
- Reuse shared controls, status treatments, tables, and layout patterns. Use semantic HTML, visible focus states, accessible names, and keyboard-operable dialogs and menus.
- Use the light HR SaaS design system documented in `docs/DESIGN_SYSTEM.md`. Keep status colors consistent and use tabular numerals for metrics and times.
- Make desktop navigation persistent and adapt it for tablet and mobile. Tables may scroll horizontally on narrow screens; forms and actions must remain touch-friendly.
- Use realistic Cambodian-style sample names and consistent dates/times. Clearly treat interactive mutations as temporary client-side mock behavior.
- Use `lucide-react` icons directly in components with consistent sizing and stroke weight. Do not introduce unrelated rewrites, excessive decoration, emoji as interface icons, or duplicated page-specific controls when a shared component fits.

## Validation

When implementation or the user asks for validation, run the available TypeScript, lint, and production build checks. Report each result accurately; do not claim checks passed when they were not run. Keep `docs/DEVELOPMENT_PROGRESS.md` synchronized with implemented routes, reusable UI, interactions, known issues, and checks.

## Current implementation plan

1. Establish design tokens and document project structure.
2. Build reusable shell, chart, table, status, and form controls without new dependencies.
3. Implement Dashboard, Employees, Departments, Attendance, Leave Management, Schedule & Shifts, Holidays, Reports, and Settings with shared static data.
4. Wire local search, filters, dialogs, toasts, navigation, and report export affordances.
5. Validate responsive layouts and run the requested project checks.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
