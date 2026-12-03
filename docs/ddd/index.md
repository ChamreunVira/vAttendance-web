# Domain-Driven Design (DDD) Analysis

**Project:** Employee Attendance Management System  
**Version:** 1.0  
**Architecture:** Laravel Modular Monolith  
**Frontend:** Next.js + TypeScript  
**Backend:** Laravel + PHP

---

## 1. Domain Overview

Domain-Driven Design (DDD) is an approach that focuses on understanding business rules and processes before writing code.

Our main domain is Employee Attendance Management.

The system helps an organization manage:

- Employee information
- Employee attendance
- Work schedules and shifts
- QR code attendance
- Leave requests
- Attendance corrections
- Attendance reports

## 2. Domain Classification

### 2.1 Core Domain

The main business features that provide the most value.

- Attendance Management
- QR Code Attendance
- Attendance Calculation
- Work Schedule Management

### 2.2 Supporting Domain

Features that support the main business.

- Employee Management
- Leave Management
- Attendance Correction
- Holiday Management
- Reporting

### 2.3 Generic Domain

Common features used by many applications.

- Authentication
- Authorization
- Notifications
- Audit Logs

---

## 3. Bounded Contexts

A Bounded Context is a clear business area with its own rules and responsibilities.

Our system has eight Bounded Contexts:

1. Identity & Access Context
   - Login and logout
   - Authentication
   - Roles and permissions

2. Employee Context
   - Employee profiles
   - Departments
   - Positions
   - Employee status

3. Work Schedule Context
   - Work schedules
   - Shifts
   - Working days
   - Schedule assignments

4. QR Attendance Context
   - QR code generation
   - QR token validation
   - Token expiration
   - Check-in and check-out requests

5. Attendance Context
   - Attendance records
   - Late calculation
   - Working hours
   - Attendance status

6. Leave Context
   - Leave types
   - Leave requests
   - Leave approval
   - Leave history

7. Attendance Correction Context
   - Correction requests
   - HR approval
   - Attendance change history

8. Notification & Reporting Context
   - Notifications
   - Attendance reports
   - Dashboard summaries
   - Audit information

All contexts will run inside one Laravel application.

---

## 4. Domain Entities

An Entity is an object that has its own identity.

| Entity               | Responsibility                   |
| -------------------- | -------------------------------- |
| User                 | Stores login information         |
| Employee             | Stores employee information      |
| Department           | Stores department information    |
| Position             | Stores job positions             |
| WorkSchedule         | Defines working schedules        |
| Shift                | Defines work start and end times |
| ScheduleAssignment   | Assigns schedules to employees   |
| QRToken              | Stores QR token information      |
| AttendanceRecord     | Stores attendance information    |
| LeaveType            | Defines leave types              |
| LeaveRequest         | Stores leave requests            |
| AttendanceCorrection | Stores correction requests       |
| Holiday              | Stores holiday information       |
| Notification         | Stores notifications             |

---

## 5. Value Objects

A Value Object represents a business value without its own identity.

| Value Object     | Purpose                             |
| ---------------- | ----------------------------------- |
| WorkTime         | Represents start and end times      |
| DateRange        | Represents a date range             |
| GracePeriod      | Represents allowed late minutes     |
| QRTokenValue     | Represents a QR token               |
| AttendanceStatus | Represents attendance status        |
| LeaveDuration    | Represents leave duration           |
| ApprovalStatus   | Represents approval status          |
| WorkingHours     | Represents calculated working hours |

Example:

```php
final readonly class GracePeriod
{
    public function __construct(
        public int $minutes
    ) {
        if ($minutes < 0) {
            throw new InvalidArgumentException(
                'Grace period cannot be negative.'
            );
        }
    }
}
```

---

## 6. Aggregates and Aggregate Roots

An Aggregate is a group of related objects that follow business rules together.

An Aggregate Root controls changes inside that group.

### 6.1 Employee Aggregate

Aggregate Root: Employee

Responsibilities:

- Store employee information
- Manage employee status
- Assign department
- Assign position

Business Rules:

- Each employee must have a unique employee code.
- Inactive employees cannot perform attendance actions.
- Employee information must be validated.

### 6.2 Work Schedule Aggregate

Aggregate Root: WorkSchedule

Responsibilities:

- Manage working days
- Manage shift patterns
- Manage schedule details
- Manage effective dates

Business Rules:

- Each schedule must have valid working days.
- Each shift must have valid start and end times.
- Overnight shifts must be supported.
- Schedule assignments must follow effective dates.

### 6.3 QR Attendance Aggregate

Aggregate Root: QRSession

Responsibilities:

- Generate QR tokens
- Store expiration time
- Track QR session status

Business Rules:

- QR tokens must be valid before attendance is recorded.
- Expired tokens must be rejected.
- QR tokens must be difficult to guess.

### 6.4 Attendance Aggregate

Aggregate Root: AttendanceRecord

Responsibilities:

- Record check-in time
- Record check-out time
- Calculate late minutes
- Calculate working hours
- Manage attendance status

Business Rules:

- Every attendance record must belong to an employee.
- Check-in must happen before check-out.
- Duplicate check-ins must be prevented.
- Late minutes must follow the assigned schedule and grace period.

### 6.5 Leave Request Aggregate

Aggregate Root: LeaveRequest

Responsibilities:

- Store leave information
- Store leave dates
- Store leave reasons
- Manage approval status

Business Rules:

- Employees must provide a reason.
- HR must review leave requests.
- Only pending requests can be approved or rejected.
- Employees cannot approve their own requests.

### 6.6 Attendance Correction Aggregate

Aggregate Root: AttendanceCorrection

Responsibilities:

- Store correction requests
- Store requested attendance times
- Store correction reasons
- Manage HR decisions

Business Rules:

- Employees must provide a correction reason.
- HR must approve or reject requests.
- Original attendance information must be preserved.
- Approved changes must be recorded in audit history.

---

## 7. Domain Services

A Domain Service contains business logic that does not naturally belong to one Entity.

| Domain Service              | Responsibility               |
| --------------------------- | ---------------------------- |
| QRTokenValidator            | Validates QR tokens          |
| AttendanceCalculator        | Calculates attendance        |
| LateCalculationService      | Calculates late minutes      |
| WorkingHoursCalculator      | Calculates working hours     |
| ScheduleResolver            | Finds employee schedules     |
| LeaveApprovalService        | Handles leave approval rules |
| AttendanceCorrectionService | Handles correction rules     |

### Late Calculation Example

Given:

- Shift start: 08:00
- Grace period: 15 minutes
- Employee check-in: 08:20

Result:

- Allowed check-in time: 08:15
- Late duration: 5 minutes

The calculation must use the assigned work schedule.

---

## 8. Domain Events

A Domain Event describes something important that has already happened.

| Event                 | Description                   |
| --------------------- | ----------------------------- |
| EmployeeCreated       | An employee was created       |
| EmployeeDeactivated   | An employee was deactivated   |
| ScheduleAssigned      | A schedule was assigned       |
| QRTokenGenerated      | A QR token was generated      |
| EmployeeCheckedIn     | An employee checked in        |
| EmployeeCheckedOut    | An employee checked out       |
| AttendanceCalculated  | Attendance was calculated     |
| LeaveRequestSubmitted | A leave request was submitted |
| LeaveRequestApproved  | A leave request was approved  |
| LeaveRequestRejected  | A leave request was rejected  |
| CorrectionSubmitted   | A correction was submitted    |
| CorrectionApproved    | A correction was approved     |
| CorrectionRejected    | A correction was rejected     |

Example workflow:

Employee submits leave request
-> LeaveRequestSubmitted
-> Notification Service
-> HR receives notification

---

## 9. Context Map

A Context Map describes how different Bounded Contexts communicate.

| From          | To           | Purpose                            |
| ------------- | ------------ | ---------------------------------- |
| Identity      | Employee     | Connect accounts with employees    |
| Employee      | Schedule     | Assign work schedules              |
| Schedule      | Attendance   | Provide expected work times        |
| QR Attendance | Attendance   | Send validated attendance actions  |
| Attendance    | Correction   | Allow correction requests          |
| Leave         | Attendance   | Provide approved leave information |
| Attendance    | Reporting    | Provide attendance data            |
| Leave         | Notification | Notify employees about decisions   |
| Correction    | Notification | Notify employees about decisions   |

Contexts should communicate through clear interfaces or application events.

Avoid directly changing another module's internal data.

---

## 10. Main Business Workflows

### 10.1 Employee Check-in

1. Employee opens the attendance page.
2. Employee scans the rotating QR code.
3. System validates the QR token.
4. System checks employee status.
5. System finds the assigned work schedule.
6. System checks duplicate attendance.
7. System calculates late minutes.
8. System creates the attendance record.
9. System confirms successful check-in.

### 10.2 Leave Request

1. Employee creates a leave request.
2. Employee selects leave type and dates.
3. Employee provides a reason.
4. System validates the request.
5. System saves the request as Pending.
6. HR reviews the request.
7. HR approves or rejects it.
8. System notifies the employee.

### 10.3 Attendance Correction

1. Employee selects an attendance record.
2. Employee submits a correction request.
3. Employee provides the requested times.
4. Employee provides a reason.
5. System saves the request as Pending.
6. HR reviews the request.
7. HR approves or rejects it.
8. System preserves the original values.
9. System records approved changes in audit history.
10. System notifies the employee.

---

## 11. Important Business Rules

| ID     | Business Rule                                                       |
| ------ | ------------------------------------------------------------------- |
| BR-001 | Each employee must have an assigned work schedule.                  |
| BR-002 | Employees must use valid rotating QR codes.                         |
| BR-003 | QR codes must have limited expiration times.                        |
| BR-004 | Late arrival is calculated using shift start time and grace period. |
| BR-005 | Employees within the grace period are not late.                     |
| BR-006 | Overnight shifts must use the correct work date.                    |
| BR-007 | Employees cannot approve their own leave requests.                  |
| BR-008 | Only HR can approve or reject leave requests.                       |
| BR-009 | Employees must provide reasons for correction requests.             |
| BR-010 | Only HR can approve or reject correction requests.                  |
| BR-011 | Original attendance information must be preserved.                  |
| BR-012 | Holidays must be considered during attendance calculation.          |
| BR-013 | Duplicate check-in actions must be prevented.                       |
| BR-014 | Important attendance changes must be recorded.                      |

---

## 12. Important Edge Cases

The system must handle these situations:

| Situation                  | Expected Behavior               |
| -------------------------- | ------------------------------- |
| Expired QR code            | Reject attendance               |
| Invalid QR code            | Reject attendance               |
| Duplicate check-in         | Prevent duplicate record        |
| Check-out without check-in | Reject or require HR correction |
| Late arrival               | Calculate late minutes          |
| Overnight shift            | Use correct work date           |
| Approved leave             | Consider leave in attendance    |
| Duplicate leave dates      | Validate overlapping requests   |
| Approved correction        | Preserve original values        |
| Inactive employee          | Reject attendance actions       |

---

## 13. Laravel Modular Monolith Structure

All Bounded Contexts will run inside one Laravel application.

Recommended structure:

```text
backend/
└── app/
    ├── Modules/
    │   ├── Identity/
    │   ├── Employee/
    │   ├── Schedule/
    │   ├── QRAttendance/
    │   ├── Attendance/
    │   ├── Leave/
    │   ├── AttendanceCorrection/
    │   └── Notification/
    │
    └── Shared/
        ├── Domain/
        ├── Application/
        └── Infrastructure/
```

Each module can use four layers:

- Domain: Entities, Value Objects, and Business Rules.
- Application: Use Cases and Application Services.
- Infrastructure: Database and External Services.
- Presentation: Controllers, Requests, and API Resources.

---

## 14. Testing Strategy

| Test Type        | Example                           |
| ---------------- | --------------------------------- |
| Unit Test        | Calculate late minutes            |
| Unit Test        | Validate grace period             |
| Unit Test        | Validate QR expiration            |
| Feature Test     | Employee check-in API             |
| Feature Test     | HR approves leave                 |
| Feature Test     | HR approves correction            |
| Integration Test | Schedule and attendance           |
| Integration Test | Approved leave and attendance     |
| Security Test    | Employee cannot approve own leave |

Example:

Given:

- Shift starts at 08:00.
- Grace period is 15 minutes.

When:

- Employee checks in at 08:20.

Then:

- Attendance is recorded.
- Employee is marked late.
- Late duration is 5 minutes.

---

## 15. Decisions That Need Confirmation

Before implementation, confirm these business decisions:

1. QR code rotation and expiration duration.
2. Whether QR codes are displayed at the office.
3. Whether location or Wi-Fi validation is required.
4. How to handle missed check-outs.
5. How to calculate breaks and overtime.
6. How to handle overlapping shifts.
7. How to handle overlapping leave requests.
8. Whether HR can manually create attendance records.

---

## 16. DDD Summary

| Concept          | Project Design                                         |
| ---------------- | ------------------------------------------------------ |
| Domain           | Employee Attendance Management                         |
| Core Domain      | Attendance and QR Attendance                           |
| Bounded Contexts | 8 Modules                                              |
| Entities         | Employee, AttendanceRecord, LeaveRequest               |
| Value Objects    | GracePeriod, WorkTime, DateRange                       |
| Aggregates       | Employee, WorkSchedule, AttendanceRecord, LeaveRequest |
| Domain Services  | LateCalculationService, QRTokenValidator               |
| Domain Events    | EmployeeCheckedIn, LeaveRequestApproved                |
| Architecture     | Laravel Modular Monolith                               |

---

## 17. Document Status

**Document:** Domain-Driven Design Analysis  
**Version:** 1.0  
**Status:** Initial Draft - Requires Review  
**Next Step:** System Design Document
