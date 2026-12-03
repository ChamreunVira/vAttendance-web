# Employee Attendance Management System
# Database Design Document

**Version:** 1.0  
**Status:** Draft — For Review  
**Architecture:** Modular Monolith  
**Backend:** Laravel  
**Frontend:** Next.js + TypeScript  
**API:** REST API  
**Database Engine:** To be confirmed

---

## 1. Introduction

This document describes the database structure for the Employee Attendance Management System.

The database will store:

- User accounts and permissions
- Employee information
- Departments and positions
- Work schedules and shifts
- Rotating QR sessions
- Attendance records
- Leave requests and approvals
- Attendance correction requests
- Holidays
- Notifications and audit history

The database will use relational tables and foreign keys to maintain relationships between modules.

## 2. Database Design Principles

The database should follow these principles:

1. Use primary keys for every main table.
2. Use foreign keys to connect related tables.
3. Use unique constraints to prevent duplicate data.
4. Use indexes for frequently searched columns.
5. Use timestamps to track record creation and updates.
6. Use soft deletes only when records need to be restored.
7. Keep historical attendance and approval information.
8. Store timestamps consistently, preferably in UTC.
9. Use transactions for important operations.
10. Do not delete important business records without considering their history.

### 2.1 Common columns

Most tables should contain:

| Column | Type | Purpose |
|---|---|---|
| id | BIGINT | Primary key |
| created_at | TIMESTAMP | Record creation time |
| updated_at | TIMESTAMP | Last update time |

Add `deleted_at` only when soft deletion is required.

For PostgreSQL, MySQL, or Laravel migrations, the exact column types can be adjusted during implementation.

---

# 3. Database Tables

## 3.1 Identity & Access Module

This module manages user accounts, roles, and permissions.

### Table: users

Stores login information.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| name | VARCHAR(150) | NOT NULL |
| email | VARCHAR(255) | UNIQUE, NOT NULL |
| password | VARCHAR(255) | NOT NULL |
| email_verified_at | TIMESTAMP | NULL |
| is_active | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMP | NOT NULL |
| updated_at | TIMESTAMP | NOT NULL |

Notes:
- Passwords must be hashed.
- Inactive users cannot log in.
- One user account belongs to one employee, if the account represents an employee.
- Admin accounts may exist without an employee profile if required.

### Table: roles

Stores system roles.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| name | VARCHAR(100) | UNIQUE |
| description | TEXT | NULL |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Initial roles:

- ADMIN
- HR_MANAGER
- EMPLOYEE

### Table: permissions

Stores individual system permissions.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| name | VARCHAR(150) | UNIQUE |
| description | TEXT | NULL |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Example permissions:

- employee.view
- employee.create
- employee.update
- employee.delete
- attendance.view
- attendance.manage
- leave.approve
- correction.approve
- report.view

### Table: role_user

Connects users and roles.

| Column | Type | Constraint |
|---|---|---|
| user_id | BIGINT | PK, FK |
| role_id | BIGINT | PK, FK |

Relationship: Many users can have many roles.

### Table: permission_role

Connects roles and permissions.

| Column | Type | Constraint |
|---|---|---|
| role_id | BIGINT | PK, FK |
| permission_id | BIGINT | PK, FK |

Relationship: Many roles can have many permissions.

---

## 3.2 Employee Module

### Table: departments

Stores organization departments.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| name | VARCHAR(150) | NOT NULL |
| description | TEXT | NULL |
| is_active | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Example departments:

- Information Technology
- Human Resources
- Finance
- Marketing

Department names should be unique if the organization does not allow duplicate names.

### Table: positions

Stores employee job positions.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| name | VARCHAR(150) | NOT NULL |
| description | TEXT | NULL |
| is_active | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Examples:

- Software Developer
- HR Officer
- Accountant
- IT Manager

### Table: employees

Stores employee profile information.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| user_id | BIGINT | FK, UNIQUE, NULL |
| employee_code | VARCHAR(50) | UNIQUE, NOT NULL |
| first_name | VARCHAR(100) | NOT NULL |
| last_name | VARCHAR(100) | NOT NULL |
| gender | VARCHAR(20) | NULL |
| phone | VARCHAR(30) | NULL |
| date_of_birth | DATE | NULL |
| hire_date | DATE | NOT NULL |
| department_id | BIGINT | FK, NULL |
| position_id | BIGINT | FK, NULL |
| employment_status | VARCHAR(30) | NOT NULL |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |
| deleted_at | TIMESTAMP | NULL |

Suggested employment statuses:

- ACTIVE
- INACTIVE
- RESIGNED
- TERMINATED

Important rules:

- Employee code must be unique.
- An employee can have one user account.
- Department and position can be changed over time.
- Do not delete employee records that have attendance history.

If department and position history is required, add a separate employment history table in a future version.

---

## 3.3 Work Schedule Module

This module supports fixed schedules, rotating schedules, and overnight shifts.

### Table: work_schedules

Stores schedule definitions.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| name | VARCHAR(150) | NOT NULL |
| schedule_type | VARCHAR(30) | NOT NULL |
| description | TEXT | NULL |
| cycle_length_days | INTEGER | NULL |
| is_active | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Suggested schedule types:

- FIXED
- ROTATING

For a rotating schedule, `cycle_length_days` defines the number of days in one complete rotation.

Example:

- Day 1: Morning shift
- Day 2: Morning shift
- Day 3: Evening shift
- Day 4: Evening shift
- Day 5: Off
- Day 6: Off

The cycle contains six days and repeats.

### Table: shifts

Stores shift definitions.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| name | VARCHAR(100) | NOT NULL |
| start_time | TIME | NOT NULL |
| end_time | TIME | NOT NULL |
| grace_period_minutes | INTEGER | DEFAULT 0 |
| is_overnight | BOOLEAN | DEFAULT FALSE |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Example shifts:

| Shift | Start | End | Overnight |
|---|---|---|---|
| Morning | 08:00 | 17:00 | No |
| Evening | 14:00 | 22:00 | No |
| Night | 22:00 | 06:00 | Yes |

The grace period determines how many minutes an employee can arrive after the scheduled start time without being late.

### Table: work_schedule_days

Defines the shifts or off days inside a schedule.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| work_schedule_id | BIGINT | FK |
| day_number | INTEGER | NOT NULL |
| shift_id | BIGINT | FK, NULL |
| is_working_day | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Important design:

- For a fixed weekly schedule, `day_number` represents a weekday (1–7).
- For a rotating schedule, `day_number` represents a cycle day (1–N).
- A non-working day has `is_working_day = false` and no shift.
- A working day must have a shift.

Add a unique constraint on:

`work_schedule_id + day_number`

### Table: employee_schedule_assignments

Connects employees to their schedules for a date range.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| employee_id | BIGINT | FK |
| work_schedule_id | BIGINT | FK |
| effective_from | DATE | NOT NULL |
| effective_to | DATE | NULL |
| rotation_start_date | DATE | NULL |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Rules:

- An employee must have a valid schedule for a working date.
- `effective_from` defines when the assignment starts.
- `effective_to` defines when the assignment ends.
- For rotating schedules, `rotation_start_date` identifies the first day of the rotation cycle.
- An employee should not have overlapping active schedule assignments.

Overlapping date ranges should be checked by application logic and, where possible, database constraints.

---

## 3.4 QR Attendance Module

### Table: qr_sessions

Stores rotating QR sessions.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| token_hash | VARCHAR(255) | UNIQUE, NOT NULL |
| generated_by | BIGINT | FK |
| starts_at | TIMESTAMP | NOT NULL |
| expires_at | TIMESTAMP | NOT NULL |
| status | VARCHAR(30) | NOT NULL |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Suggested statuses:

- ACTIVE
- EXPIRED
- REVOKED

Security rules:

- Generate a random token for each QR session.
- Store only the token hash in the database.
- Do not store the original QR token.
- Check the token expiration during attendance validation.
- Only authorized users or system processes can generate QR sessions.
- Do not trust the QR image alone; validate the token on the backend.

The exact QR rotation interval is still TBD.

---

## 3.5 Attendance Module

### Table: attendance_records

Stores employee attendance information.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| employee_id | BIGINT | FK |
| work_date | DATE | NOT NULL |
| work_schedule_id | BIGINT | FK, NULL |
| shift_id | BIGINT | FK, NULL |
| check_in_at | TIMESTAMP | NULL |
| check_out_at | TIMESTAMP | NULL |
| late_minutes | INTEGER | DEFAULT 0 |
| worked_minutes | INTEGER | DEFAULT 0 |
| status | VARCHAR(30) | NOT NULL |
| remarks | TEXT | NULL |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Suggested attendance statuses:

- PRESENT
- LATE
- ABSENT
- ON_LEAVE
- HOLIDAY
- DAY_OFF
- INCOMPLETE

Important rules:

- One employee can have only one attendance record per work date in the first version.
- Use a unique constraint on `employee_id + work_date`.
- A check-out time cannot be earlier than check-in time.
- Late minutes must be calculated by backend business logic.
- Store the schedule and shift used for the attendance calculation.
- Do not rely on the employee's current schedule to calculate old attendance.

**Overnight shift example:**

An employee works from 22:00 on December 2 to 06:00 on December 3.

The attendance record should use:

- `work_date`: December 2
- `check_in_at`: December 2, 22:00
- `check_out_at`: December 3, 06:00

This keeps the attendance connected to the original assigned work date.

### Table: attendance_audits

Stores changes made to attendance records.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| attendance_record_id | BIGINT | FK |
| changed_by | BIGINT | FK |
| action | VARCHAR(50) | NOT NULL |
| old_values | JSON | NULL |
| new_values | JSON | NULL |
| reason | TEXT | NULL |
| created_at | TIMESTAMP | NOT NULL |

Examples:

- Attendance created
- Check-in corrected
- Check-out corrected
- Attendance status changed

This table helps HR review attendance changes.

### Table: holidays

Stores official holidays.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| name | VARCHAR(150) | NOT NULL |
| holiday_date | DATE | NOT NULL |
| description | TEXT | NULL |
| is_active | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Add an index on `holiday_date`.

The attendance calculation service must check holidays before marking employees absent.

---

## 3.6 Leave Module

### Table: leave_types

Stores leave categories.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| name | VARCHAR(100) | NOT NULL |
| description | TEXT | NULL |
| is_paid | BOOLEAN | DEFAULT TRUE |
| is_active | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Examples:

- Annual Leave
- Sick Leave
- Personal Leave
- Unpaid Leave

Leave balance rules are not finalized. A separate leave balance or leave transaction design may be required later.

### Table: leave_requests

Stores employee leave requests.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| employee_id | BIGINT | FK |
| leave_type_id | BIGINT | FK |
| start_date | DATE | NOT NULL |
| end_date | DATE | NOT NULL |
| reason | TEXT | NOT NULL |
| status | VARCHAR(30) | NOT NULL |
| reviewed_by | BIGINT | FK, NULL |
| reviewed_at | TIMESTAMP | NULL |
| reviewer_comment | TEXT | NULL |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Suggested statuses:

- PENDING
- APPROVED
- REJECTED
- CANCELLED

Rules:

- Employees can submit their own leave requests.
- Only authorized HR Managers can approve or reject requests.
- Employees cannot approve their own requests.
- The end date must not be earlier than the start date.
- Approved leave should be considered during attendance calculation.
- Overlapping approved leave requests must be prevented.

Partial-day leave is not finalized. If required, add fields such as `leave_duration_type`, `start_time`, and `end_time`.

### Table: leave_approval_histories

Stores leave approval actions.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| leave_request_id | BIGINT | FK |
| action_by | BIGINT | FK |
| action | VARCHAR(30) | NOT NULL |
| comment | TEXT | NULL |
| created_at | TIMESTAMP | NOT NULL |

This table keeps the approval history even if a request is reviewed more than once.

---

## 3.7 Attendance Correction Module

### Table: attendance_correction_requests

Stores employee requests to correct attendance.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| attendance_record_id | BIGINT | FK |
| employee_id | BIGINT | FK |
| requested_check_in_at | TIMESTAMP | NULL |
| requested_check_out_at | TIMESTAMP | NULL |
| reason | TEXT | NOT NULL |
| status | VARCHAR(30) | NOT NULL |
| reviewed_by | BIGINT | FK, NULL |
| reviewed_at | TIMESTAMP | NULL |
| reviewer_comment | TEXT | NULL |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

Suggested statuses:

- PENDING
- APPROVED
- REJECTED
- CANCELLED

Rules:

- Employees can request corrections for their own attendance.
- A reason is required.
- Only authorized HR Managers can approve or reject corrections.
- The original attendance values must be preserved.
- The attendance record is updated only after approval.
- Every approved change must create an attendance audit record.

### Table: attendance_correction_histories

Stores correction review history.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| correction_request_id | BIGINT | FK |
| action_by | BIGINT | FK |
| action | VARCHAR(30) | NOT NULL |
| comment | TEXT | NULL |
| created_at | TIMESTAMP | NOT NULL |

---

## 3.8 Notification Module

### Table: notifications

Stores notifications for users.

If using Laravel database notifications, follow Laravel's standard notification table structure.

| Column | Type | Constraint |
|---|---|---|
| id | UUID | PK |
| type | VARCHAR(255) | NOT NULL |
| notifiable_type | VARCHAR(255) | NOT NULL |
| notifiable_id | BIGINT | NOT NULL |
| data | JSON | NOT NULL |
| read_at | TIMESTAMP | NULL |
| created_at | TIMESTAMP | NULL |
| updated_at | TIMESTAMP | NULL |

Examples:

- Leave request submitted
- Leave request approved
- Leave request rejected
- Attendance correction approved
- Attendance correction rejected

The `notifiable_type` and `notifiable_id` columns support Laravel's polymorphic notification relationship.

---

## 3.9 Audit Module

### Table: audit_logs

Stores important actions across the system.

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| user_id | BIGINT | FK, NULL |
| module | VARCHAR(100) | NOT NULL |
| action | VARCHAR(100) | NOT NULL |
| entity_type | VARCHAR(150) | NULL |
| entity_id | VARCHAR(100) | NULL |
| description | TEXT | NULL |
| ip_address | VARCHAR(45) | NULL |
| user_agent | TEXT | NULL |
| created_at | TIMESTAMP | NOT NULL |

Examples:

- Employee created
- Employee deactivated
- Schedule assigned
- User role changed
- QR session revoked

Do not store passwords, original QR tokens, or other secrets in audit logs.

---

# 4. Database Relationships

| Parent | Child | Relationship |
|---|---|---|
| users | employees | One-to-One |
| users | roles | Many-to-Many |
| roles | permissions | Many-to-Many |
| departments | employees | One-to-Many |
| positions | employees | One-to-Many |
| work_schedules | work_schedule_days | One-to-Many |
| shifts | work_schedule_days | One-to-Many |
| employees | employee_schedule_assignments | One-to-Many |
| work_schedules | employee_schedule_assignments | One-to-Many |
| users | qr_sessions | One-to-Many |
| employees | attendance_records | One-to-Many |
| work_schedules | attendance_records | One-to-Many |
| shifts | attendance_records | One-to-Many |
| attendance_records | attendance_audits | One-to-Many |
| leave_types | leave_requests | One-to-Many |
| employees | leave_requests | One-to-Many |
| leave_requests | leave_approval_histories | One-to-Many |
| attendance_records | attendance_correction_requests | One-to-Many |
| attendance_correction_requests | attendance_correction_histories | One-to-Many |
| users | notifications | One-to-Many |

---

# 5. Entity Relationship Diagram (ERD)

The following diagram shows the main database relationships.

```mermaid
erDiagram
    USERS ||--o| EMPLOYEES : has
    USERS }o--o{ ROLES : assigned
    ROLES }o--o{ PERMISSIONS : contains

    DEPARTMENTS ||--o{ EMPLOYEES : contains
    POSITIONS ||--o{ EMPLOYEES : assigns

    WORK_SCHEDULES ||--o{ WORK_SCHEDULE_DAYS : defines
    SHIFTS ||--o{ WORK_SCHEDULE_DAYS : uses

    EMPLOYEES ||--o{ EMPLOYEE_SCHEDULE_ASSIGNMENTS : receives
    WORK_SCHEDULES ||--o{ EMPLOYEE_SCHEDULE_ASSIGNMENTS : assigned

    USERS ||--o{ QR_SESSIONS : generates

    EMPLOYEES ||--o{ ATTENDANCE_RECORDS : has
    WORK_SCHEDULES ||--o{ ATTENDANCE_RECORDS : references
    SHIFTS ||--o{ ATTENDANCE_RECORDS : references
    ATTENDANCE_RECORDS ||--o{ ATTENDANCE_AUDITS : tracks

    EMPLOYEES ||--o{ LEAVE_REQUESTS : submits
    LEAVE_TYPES ||--o{ LEAVE_REQUESTS : categorizes
    LEAVE_REQUESTS ||--o{ LEAVE_APPROVAL_HISTORIES : tracks

    ATTENDANCE_RECORDS ||--o{ ATTENDANCE_CORRECTION_REQUESTS : receives
    EMPLOYEES ||--o{ ATTENDANCE_CORRECTION_REQUESTS : submits
    ATTENDANCE_CORRECTION_REQUESTS ||--o{ ATTENDANCE_CORRECTION_HISTORIES : tracks

    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ AUDIT_LOGS : performs
```

Note: The ERD shows the main relationships. The detailed foreign keys and constraints are defined in the table sections above.

---

# 6. Important Database Constraints

The following constraints should be implemented.

| Table | Constraint | Purpose |
|---|---|---|
| users | UNIQUE(email) | Prevent duplicate accounts |
| employees | UNIQUE(employee_code) | Prevent duplicate employee codes |
| employees | UNIQUE(user_id) | One account per employee |
| work_schedule_days | UNIQUE(work_schedule_id, day_number) | Prevent duplicate schedule days |
| attendance_records | UNIQUE(employee_id, work_date) | Prevent duplicate daily attendance |
| qr_sessions | UNIQUE(token_hash) | Prevent duplicate QR token hashes |

Additional validation:

- `expires_at` must be later than `starts_at`.
- `end_date` must not be earlier than `start_date`.
- Check-out must be later than check-in.
- Grace period and calculated minutes cannot be negative.
- A working schedule day must have a shift.
- A non-working schedule day must not have a shift.

Some rules need application-level validation because they involve multiple records or date ranges.

---

# 7. Index Design

Indexes help the system find records faster.

Recommended indexes:

| Table | Index columns | Reason |
|---|---|---|
| employees | employee_code | Search employee |
| employees | department_id | Filter by department |
| employees | employment_status | Filter active employees |
| attendance_records | employee_id, work_date | Employee attendance history |
| attendance_records | work_date, status | Daily attendance reports |
| attendance_records | shift_id | Filter by shift |
| leave_requests | employee_id, status | Employee leave history |
| leave_requests | status, start_date | HR pending request list |
| attendance_correction_requests | status, created_at | HR correction list |
| qr_sessions | token_hash | QR token validation |
| qr_sessions | expires_at, status | Find active QR sessions |
| holidays | holiday_date | Holiday lookup |
| audit_logs | user_id, created_at | User activity history |

The unique constraints already create indexes in most relational database systems. Avoid creating duplicate indexes for the same columns.

---

# 8. Foreign Key Delete Rules

Use safe delete rules to protect important records.

| Relationship | Recommended behavior |
|---|---|
| User → Employee | Restrict deletion or set null when appropriate |
| Department → Employee | Restrict deletion |
| Position → Employee | Restrict deletion |
| Employee → Attendance | Restrict deletion |
| Employee → Leave Request | Restrict deletion |
| Attendance → Correction Request | Restrict deletion |
| Work Schedule → Schedule Assignment | Restrict deletion |
| Shift → Work Schedule Day | Restrict deletion |
| Role → User | Cascade pivot record deletion |
| Role → Permission | Cascade pivot record deletion |

For important business records, prefer deactivation or soft deletion instead of physical deletion.

---

# 9. Data Integrity and Business Rules

## 9.1 Attendance

When an employee checks in:

1. Validate the user account.
2. Find the employee profile.
3. Find the employee's schedule for the current work date.
4. Validate the QR token.
5. Check whether the employee already has a check-in.
6. Create or update the attendance record.
7. Calculate late minutes.
8. Save the result inside a database transaction.

## 9.2 Late calculation

Example:

- Shift start: 08:00
- Grace period: 15 minutes
- Employee check-in: 08:20

Calculation:

`Late minutes = 08:20 - 08:15 = 5 minutes`

The employee is 5 minutes late.

The calculation must use the assigned shift, not a fixed system-wide start time.

## 9.3 Leave approval

When HR approves a leave request:

1. Confirm the request is still pending.
2. Confirm the reviewer has permission.
3. Prevent self-approval.
4. Validate date conflicts.
5. Update the request status.
6. Save the approval