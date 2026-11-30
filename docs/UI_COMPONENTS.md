# UI Components

Reusable components are kept flat in `components/`.

| Component | Responsibility |
| --- | --- |
| `RootLayout` | Responsive sidebar, topbar, notifications, profile menu, page content |
| `PageHeader` | Title, description, breadcrumbs context, page actions |
| `Button` | Primary, secondary, and quiet actions with disabled states |
| `StatCard` | Metric, trend, and compact sparkline |
| `StatusBadge` | Consistent semantic status treatment |
| `DataTable` | Shared table frame and responsive overflow |
| `Modal` | Accessible dialog shell and Escape/backdrop close |
| `Toast` | Short-lived local feedback for mock interactions |
| `Field` / `inputClass` | Shared label and native input styling |
| `DatePicker` | Labeled native single-date control |
| `DateRangePicker` | Labeled pair of native start/end date controls |
| `TimePicker` | Labeled native time control |
| `Pagination` | Local page controls |
| `AttendanceChart` | Responsive Chart.js attendance trend with period-specific static sample data |

Each reusable component has its own PascalCase file and is imported directly from that file. `inputClass` is a shared style constant in `inputClass.ts`. Each route owns its page-specific content and interactions in its route `page.tsx`; the dashboard composition and local state live in `app/page.tsx`. Reuse small primitives such as tables, badges, fields, and dialogs; do not route pages through a generic page/view component. Use `lucide-react` icons directly. Use native labeled inputs/selects and `type="date"`/`type="time"` where suitable; no date-picker dependency is present. Page controls should pass meaningful labels, not rely on placeholder text alone. Search and filter rows are composed from these shared primitives. Mock writes remain in component state only.
