# AttendiX Attendance Management

A responsive frontend preview for managing employee attendance, leave, shifts, holidays, and team reports. The interface runs entirely on local static TypeScript data; it does not require a backend and does not persist edits.

## Getting started

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

- `/` — Dashboard
- `/employees` — Employee directory and profile details
- `/departments` — Department directory
- `/attendance` — Daily attendance records and filters
- `/leaves` — Leave requests and review actions
- `/schedules` — Shift directory and assignment preview
- `/holidays` — Holiday calendar and list
- `/reports` — Trends, comparison, and sample CSV download
- `/settings` — Company, attendance, notification, and profile settings

## Project notes

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4.
- Inter is self-hosted in `public/fonts/` and loaded with `next/font/local`.
- Local create/edit/approval actions reset on refresh. Report export downloads sample CSV data.
- See [docs/PROJECT_OVERVIEW.md](docs/PROJECT_OVERVIEW.md) and [docs/DEVELOPMENT_PROGRESS.md](docs/DEVELOPMENT_PROGRESS.md).

## Checks

```bash
bun run lint
bunx tsc --noEmit
bun run build
```
