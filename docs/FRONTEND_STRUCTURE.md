# Frontend Structure

```text
app/
  layout.tsx                 Root metadata, font, global CSS
  page.tsx                   Dashboard route
  (workspace)/               Shared management shell
    layout.tsx
    employees/page.tsx         Employee fields, metrics, columns, and filters
    departments/page.tsx       Department fields, metrics, and columns
    attendance/page.tsx        Attendance records, metrics, and date filter
    leaves/page.tsx            Leave records, period control, and review actions
    schedules/page.tsx         Shift records and assignment controls
    holidays/page.tsx          Holiday records and calendar
    reports/page.tsx           Report metrics, charts, filters, and CSV export
    settings/page.tsx          Company, attendance, notification, and profile settings
components/                  Flat shared component directory
data/                        Reusable static mock data
types/                       Domain types
docs/                        Product and implementation docs
```

The App Router uses a route group for the shared shell without adding a URL segment. The root dashboard composes its shell and dashboard content directly in `app/page.tsx`; management pages get the shell from `app/(workspace)/layout.tsx` and own their route-specific content in their own `page.tsx`. Keep `components/` flat and give each reusable React component its own PascalCase file; import those components directly. Reuse focused primitives and do not add a generic management view that hides each page's content behind conditional configuration. Keep static employee, department, attendance, leave, schedule, and holiday relationships centralized in `data/`; keep local temporary UI state in client components. No API or persistence layer exists.
