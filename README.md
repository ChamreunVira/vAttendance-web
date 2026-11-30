# Attendance Management System

A responsive attendance management dashboard for HR teams and managers. It brings employee records, daily attendance, leave requests, shifts, holidays, and reports into one interface.

This repository contains a frontend demo. It uses local sample data and temporary browser state. It has no backend, authentication, or database, so changes do not persist after a page refresh.

## Features

- Dashboard with attendance summaries, a period-based attendance chart, and recent activity
- Employee and department directories
- Attendance records with local search and filters
- Leave request review actions
- Shift and holiday views
- Reports with sample CSV export
- Settings screens for common workspace preferences
- Responsive navigation and layouts for desktop, tablet, and mobile

All records are sample data. Actions such as creating or editing records, approving leave, and checking in are demonstrations only.

## Technology

- Next.js 16 App Router and React 19
- TypeScript
- Tailwind CSS 4
- Chart.js with `react-chartjs-2`
- `lucide-react` for interface icons
- Local Inter font files loaded with `next/font/local`

## Requirements

- Bun 1.3.14, as specified by the project

## Run locally

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Dashboard and attendance overview |
| `/employees` | Employee directory and details |
| `/departments` | Department directory |
| `/attendance` | Attendance records and filters |
| `/leaves` | Leave requests and review actions |
| `/schedules` | Shifts and assignment previews |
| `/holidays` | Holiday list and calendar |
| `/reports` | Attendance summaries and sample CSV export |
| `/settings` | Company, attendance, notification, and profile settings |

## Project structure

```text
app/                  Routes and page layouts
  (workspace)/        Shared layout for management pages
components/           Reusable interface components
data/                 Static sample records and chart data
types/                Shared TypeScript domain types
docs/                 Design and implementation notes
```

The route group in `app/(workspace)/` provides the shared application shell without adding a path segment to the URLs. Each route owns its page content and local interactions. Shared controls and layout elements live in `components/`; sample records live in `data/`.

## Checks

```bash
bun run lint
bunx tsc --noEmit
bun run build --webpack
```

There is no automated test script in this project yet.

## Project notes

- Sample records are defined in `data/mockData.ts`; period-specific chart values are in `data/attendanceChartData.ts`.
- Create, edit, approval, filter, and check-in interactions run in the browser and reset on refresh.
- Report export downloads sample CSV data; it is not generated from a server or persistent data store.
- See [docs/PROJECT_OVERVIEW.md](docs/PROJECT_OVERVIEW.md), [docs/FRONTEND_STRUCTURE.md](docs/FRONTEND_STRUCTURE.md), and [docs/DEVELOPMENT_PROGRESS.md](docs/DEVELOPMENT_PROGRESS.md) for implementation details.
