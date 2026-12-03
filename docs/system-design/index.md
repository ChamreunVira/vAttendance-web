# System Design Document

## Employee Attendance Management System

**Version:** 1.0  
**Status:** Initial Draft - Requires Review  
**Architecture:** Laravel Modular Monolith  
**Frontend:** Next.js + TypeScript  
**Backend:** Laravel + PHP  
**API Style:** REST API  
**Organization:** Single Organization

---

# 1. Introduction

## 1.1 Purpose

This document describes the technical design of the Employee Attendance Management System.

It explains:

- System architecture
- User roles and interactions
- System workflows
- Module responsibilities
- Communication between modules
- API structure
- Security and data flow

This document will guide developers during implementation.

## 1.2 System Overview

The Employee Attendance Management System is a web-based application.

It allows employees to record attendance using rotating QR codes. HR Managers can manage employee information, work schedules, leave requests, and attendance corrections.

The system will have two main applications:

1. Frontend: Next.js + TypeScript
2. Backend: Laravel Modular Monolith

The frontend communicates with the backend through REST APIs.

## 1.3 System Goals

- Manage employee information.
- Record attendance using QR codes.
- Calculate late arrivals automatically.
- Support different work schedules.
- Manage employee leave requests.
- Manage attendance correction requests.
- Generate attendance reports.
- Protect employee information.

---

# 2. System Architecture

## 2.1 Architecture Style

The system will use a Modular Monolith architecture.

A Modular Monolith means all backend modules run inside one Laravel application.

Each module has its own responsibilities and business rules.

The modules are organized separately, but they share the same application and deployment.

### Why Modular Monolith?

- Easier to develop and maintain.
- No need to manage multiple backend services.
- Modules can be organized clearly.
- Easier database transactions.
- Suitable for a single organization.
- Can be expanded in the future.

### Important

This project will NOT use Microservices.

All backend modules will run inside one Laravel application.

## 2.2 High-Level Architecture Diagram

```mermaid
flowchart TB
    subgraph CLIENT["Client Layer"]
        ADMIN["Admin"]
        HR["HR Manager"]
        EMP["Employee"]
    end

    subgraph FRONTEND["Frontend Layer"]
        NEXT["Next.js + TypeScript"]
        UI["Reusable UI Components"]
        API_CLIENT["API Client"]
    end

    subgraph BACKEND["Backend Layer - Laravel Modular Monolith"]
        API["REST API"]

        ID["Identity Module"]
        EMPLOYEE["Employee Module"]
        SCHEDULE["Schedule Module"]
        QR["QR Attendance Module"]
        ATTENDANCE["Attendance Module"]
        LEAVE["Leave Module"]
        CORRECTION["Correction Module"]
        REPORT["Reporting Module"]
        NOTIFY["Notification Module"]
    end

    subgraph DATA["Data Layer"]
        DB[("PostgreSQL / MySQL")]
        FILES["File Storage"]
    end

    ADMIN --> NEXT
    HR --> NEXT
    EMP --> NEXT

    NEXT --> UI
    UI --> API_CLIENT
    API_CLIENT <--> API

    API --> ID
    API --> EMPLOYEE
    API --> SCHEDULE
    API --> QR
    API --> ATTENDANCE
    API --> LEAVE
    API --> CORRECTION
    API --> REPORT

    ID --> DB
    EMPLOYEE --> DB
    SCHEDULE --> DB
    QR --> DB
    ATTENDANCE --> DB
    LEAVE --> DB
    CORRECTION --> DB
    REPORT --> DB
    NOTIFY --> DB
    EMPLOYEE --> FILES
```

## 2.3 Architecture Layers

The system has five main layers.

### Layer 1: Client Layer

Users access the application through a web browser.

Users:

- Admin
- HR Manager
- Employee

### Layer 2: Frontend Layer

Technology: Next.js + TypeScript.

Responsibilities:

- Display pages and components.
- Handle user interactions.
- Validate form input.
- Call backend APIs.
- Display API responses.
- Manage loading and error states.

### Layer 3: API Layer

Technology: Laravel REST API.

Responsibilities:

- Receive API requests.
- Validate incoming data.
- Authenticate users.
- Check permissions.
- Call application use cases.
- Return JSON responses.

### Layer 4: Business Layer

Contains the system's business logic.

Responsibilities:

- Calculate attendance.
- Validate QR tokens.
- Calculate late minutes.
- Manage leave approval.
- Manage attendance correction.
- Manage work schedules.

### Layer 5: Data Layer

Stores system information.

Responsibilities:

- Save employee information.
- Save attendance records.
- Save schedules.
- Save leave requests.
- Save correction requests.
- Retrieve reports.

---

# 3. System Users and Roles

The system has three main roles.

| Role       | Main Responsibility                     |
| ---------- | --------------------------------------- |
| Admin      | Manage the whole system                 |
| HR Manager | Manage employees and attendance         |
| Employee   | Manage personal attendance and requests |

## 3.1 Admin Permissions

- View dashboard.
- Manage users.
- Manage roles and permissions.
- Manage employees.
- Manage departments.
- Manage positions.
- Manage system settings.
- View attendance reports.

## 3.2 HR Manager Permissions

- View HR dashboard.
- Manage employee information.
- Manage departments and positions.
- Manage work schedules.
- Manage shifts.
- Manage holidays.
- View attendance records.
- Approve or reject leave requests.
- Approve or reject attendance correction requests.
- Generate reports.

## 3.3 Employee Permissions

- View personal dashboard.
- View personal profile.
- Scan QR codes.
- Check in and check out.
- View attendance history.
- View work schedules.
- Submit leave requests.
- View leave request status.
- Submit attendance correction requests.
- View correction request status.

---

# 4. Use Case Diagram

A Use Case Diagram shows what users can do in the system.

## 4.1 Main Use Case Diagram

```mermaid
flowchart TB
    ADMIN["Admin"]
    HR["HR Manager"]
    EMP["Employee"]

    subgraph SYSTEM["Employee Attendance Management System"]
        UC1(("Login"))
        UC2(("Manage Users"))
        UC3(("Manage Employees"))
        UC4(("Manage Departments"))
        UC5(("Manage Positions"))
        UC6(("Manage Schedules"))
        UC7(("Manage Shifts"))
        UC8(("Generate QR Code"))
        UC9(("Check In"))
        UC10(("Check Out"))
        UC11(("View Attendance"))
        UC12(("Calculate Attendance"))
        UC13(("Submit Leave"))
        UC14(("Approve Leave"))
        UC15(("Submit Correction"))
        UC16(("Approve Correction"))
        UC17(("Manage Holidays"))
        UC18(("Generate Reports"))
        UC19(("Manage Settings"))
    end

    ADMIN --> UC1
    ADMIN --> UC2
    ADMIN --> UC3
    ADMIN --> UC4
    ADMIN --> UC5
    ADMIN --> UC19
    ADMIN --> UC18

    HR --> UC1
    HR --> UC3
    HR --> UC4
    HR --> UC5
    HR --> UC6
    HR --> UC7
    HR --> UC11
    HR --> UC14
    HR --> UC16
    HR --> UC17
    HR --> UC18

    EMP --> UC1
    EMP --> UC9
    EMP --> UC10
    EMP --> UC11
    EMP --> UC13
    EMP --> UC15

    UC9 -.-> UC8
    UC9 -.-> UC12
    UC10 -.-> UC12
```

## 4.2 Use Case Descriptions

### UC-001: Login

**Actor:** Admin, HR Manager, Employee

Main steps:

1. User opens the login page.
2. User enters email and password.
3. Frontend sends login request.
4. Backend validates credentials.
5. Backend creates an authenticated session or token.
6. User enters the system.

Alternative:

- Invalid credentials: Show an error.
- Inactive account: Reject login.

### UC-002: Manage Employees

**Actor:** Admin, HR Manager

Main steps:

1. User opens employee management.
2. User views employee list.
3. User creates or updates employee information.
4. Backend validates the information.
5. Backend saves the information.
6. Frontend displays the result.

### UC-003: Check In

**Actor:** Employee

Main steps:

1. Employee opens the attendance page.
2. Employee scans the rotating QR code.
3. Frontend sends QR token to backend.
4. Backend validates QR token.
5. Backend finds the employee's schedule.
6. Backend checks attendance rules.
7. Backend calculates late minutes.
8. Backend creates attendance record.
9. Frontend displays success.

### UC-004: Submit Leave Request

**Actor:** Employee

Main steps:

1. Employee opens leave management.
2. Employee selects leave type.
3. Employee selects leave dates.
4. Employee enters a reason.
5. Employee submits the request.
6. Backend validates the request.
7. Backend saves the request as Pending.
8. HR receives a notification.

### UC-005: Approve Leave Request

**Actor:** HR Manager

Main steps:

1. HR opens pending leave requests.
2. HR selects a request.
3. HR reviews the information.
4. HR approves or rejects the request.
5. Backend saves the decision.
6. Employee receives a notification.

---

# 5. Activity Diagrams

An Activity Diagram shows the steps of a business process.

## 5.1 QR Code Attendance Activity

```mermaid
flowchart TD
    A([Start]) --> B[Employee opens attendance page]
    B --> C[Scan QR code]
    C --> D[Send QR token to backend]
    D --> E{QR token valid?}

    E -->|No| F[Show invalid or expired QR error]
    F --> Z([End])

    E -->|Yes| G[Check employee account]
    G --> H{Employee active?}

    H -->|No| F
    H -->|Yes| I[Find assigned work schedule]

    I --> J{Valid schedule?}
    J -->|No| F
    J -->|Yes| K[Check existing attendance]

    K --> L{Already checked in?}
    L -->|Yes| F
    L -->|No| M[Calculate late minutes]

    M --> N[Create attendance record]
    N --> O[Return success response]
    O --> Z
```

## 5.2 Leave Approval Activity

```mermaid
flowchart TD
    A([Start]) --> B[Employee opens leave page]
    B --> C[Enter leave information]
    C --> D[Submit leave request]
    D --> E[Validate request]

    E --> F{Request valid?}

    F -->|No| G[Show validation errors]
    G --> C

    F -->|Yes| H[Save request as Pending]
    H --> I[Notify HR]
    I --> J[HR reviews request]
    J --> K{HR decision}

    K -->|Approve| L[Save Approved status]
    K -->|Reject| M[Save Rejected status]

    L --> N[Notify employee]
    M --> N
    N --> O([End])
```

## 5.3 Attendance Correction Activity

```mermaid
flowchart TD
    A([Start]) --> B[Employee selects attendance]
    B --> C[Enter requested times]
    C --> D[Enter correction reason]
    D --> E[Submit request]

    E --> F[Validate request]
    F --> G{Valid request?}

    G -->|No| H[Show error]
    H --> C

    G -->|Yes| I[Save as Pending]
    I --> J[Notify HR]
    J --> K[HR reviews request]
    K --> L{Decision}

    L -->|Approve| M[Save original values]
    M --> N[Apply approved correction]
    N --> O[Record audit history]

    L -->|Reject| P[Keep original attendance]
    P --> Q[Record rejection decision]

    O --> R[Notify employee]
    Q --> R
    R --> S([End])
```

---

# 6. Sequence Diagrams

A Sequence Diagram shows how different parts of the system communicate over time.

## 6.1 Employee Check-in Sequence

```mermaid
sequenceDiagram
    actor Employee
    participant Frontend as Next.js
    participant API as Laravel API
    participant QR as QR Module
    participant Schedule as Schedule Module
    participant Attendance as Attendance Module
    participant DB as Database

    Employee->>Frontend: Scan QR code
    Frontend->>API: POST /api/v1/attendance/check-in
    API->>QR: Validate QR token
    QR->>DB: Check token validity
    DB-->>QR: Token information
    QR-->>API: Valid token

    API->>Schedule: Find employee schedule
    Schedule->>DB: Get schedule assignment
    DB-->>Schedule: Schedule information
    Schedule-->>API: Valid schedule

    API->>Attendance: Process check-in
    Attendance->>DB: Check existing attendance
    DB-->>Attendance: No duplicate record

    Attendance->>Attendance: Calculate late minutes
    Attendance->>DB: Create attendance record
    DB-->>Attendance: Saved record

    Attendance-->>API: Check-in successful
    API-->>Frontend: JSON success response
    Frontend-->>Employee: Show success message
```

## 6.2 Leave Approval Sequence

```mermaid
sequenceDiagram
    actor Employee
    participant Frontend as Next.js
    participant API as Laravel API
    participant Leave as Leave Module
    participant Notification as Notification Module
    participant DB as Database
    actor HR as HR Manager

    Employee->>Frontend: Submit leave request
    Frontend->>API: POST /api/v1/leave-requests
    API->>Leave: Create leave request
    Leave->>DB: Save request as Pending
    DB-->>Leave: Saved
    Leave->>Notification: LeaveRequestSubmitted
    Notification-->>HR: New request notification
    API-->>Frontend: Request submitted
    Frontend-->>Employee: Show Pending status

    HR->>Frontend: Review leave request
    Frontend->>API: POST /api/v1/leave-requests/{id}/approve
    API->>Leave: Approve request
    Leave->>DB: Update approval status
    DB-->>Leave: Updated
    Leave->>Notification: LeaveRequestApproved
    Notification-->>Employee: Leave approved
    API-->>Frontend: Approval successful
```

## 6.3 Attendance Correction Sequence

```mermaid
sequenceDiagram
    actor Employee
    participant Frontend as Next.js
    participant API as Laravel API
    participant Correction as Correction Module
    participant Attendance as Attendance Module
    participant DB as Database
    actor HR as HR Manager

    Employee->>Frontend: Submit correction request
    Frontend->>API: POST /api/v1/attendance-corrections
    API->>Correction: Create correction request
    Correction->>DB: Save as Pending
    DB-->>Correction: Saved
    Correction-->>API: Request created
    API-->>Frontend: Success response

    HR->>Frontend: Review request
    Frontend->>API: POST /api/v1/attendance-corrections/{id}/approve
    API->>Correction: Approve correction
    Correction->>Attendance: Apply approved correction
    Attendance->>DB: Preserve original and update record
    Correction->>DB: Save approval history
    DB-->>Correction: Changes saved
    Correction-->>API: Approval successful
    API-->>Frontend: Success response
    Frontend-->>Employee: Show approved status
```

---

# 7. Component Diagram

A Component Diagram shows the main software components and their responsibilities.

## 7.1 Backend Component Diagram

```mermaid
flowchart TB
    FRONTEND["Next.js Frontend"]

    subgraph LARAVEL["Laravel Application"]
        subgraph PRESENTATION["Presentation Layer"]
            CONTROLLER["API Controllers"]
            REQUEST["Form Requests"]
            RESOURCE["API Resources"]
        end

        subgraph APPLICATION["Application Layer"]
            USECASE["Use Cases"]
            DTO["Data Transfer Objects"]
            EVENTS["Application Events"]
        end

        subgraph DOMAIN["Domain Layer"]
            ENTITIES["Entities"]
            VALUE["Value Objects"]
            SERVICES["Domain Services"]
            RULES["Business Rules"]
        end

        subgraph INFRA["Infrastructure Layer"]
            REPOSITORY["Repository Implementations"]
            ELOQUENT["Eloquent Models"]
            QUEUE["Queue Jobs"]
            STORAGE["File Storage"]
        end
    end

    DB[("Database")]
    FILE["File Storage"]

    FRONTEND --> CONTROLLER
    CONTROLLER --> REQUEST
    CONTROLLER --> USECASE
    USECASE --> DTO
    USECASE --> SERVICES
    SERVICES --> ENTITIES
    SERVICES --> VALUE
    SERVICES --> RULES
    USECASE --> EVENTS
    USECASE --> REPOSITORY
    REPOSITORY --> ELOQUENT
    ELOQUENT --> DB
    EVENTS --> QUEUE
    STORAGE --> FILE
```

## 7.2 Layer Responsibilities

### Presentation Layer

Contains:

- API Controllers
- Form Requests
- API Resources

Responsibilities:

- Receive HTTP requests.
- Validate incoming data.
- Check user access.
- Call application use cases.
- Return JSON responses.

Controllers should not contain complex business logic.

### Application Layer

Contains:

- Use Cases
- Application Services
- DTOs
- Application Events

Responsibilities:

- Coordinate business operations.
- Call domain services.
- Load and save entities through repositories.
- Manage database transactions.
- Publish important events.

### Domain Layer

Contains:

- Entities
- Value Objects
- Domain Services
- Business Rules
- Domain Events

Responsibilities:

- Define business rules.
- Protect business data.
- Validate business operations.
- Calculate attendance.

The Domain Layer should not depend on Laravel controllers or HTTP requests.

### Infrastructure Layer

Contains:

- Eloquent Models
- Repository Implementations
- Database Operations
- Queue Jobs
- External Services
- File Storage

Responsibilities:

- Communicate with the database.
- Save and retrieve information.
- Connect to external services.
- Run background tasks.

---

# 8. Module Interaction Design

This section explains how the modules communicate.

## 8.1 Module Responsibilities

| Module                | Main Responsibilities               |
| --------------------- | ----------------------------------- |
| Identity              | Login, roles, permissions           |
| Employee              | Employees, departments, positions   |
| Schedule              | Work schedules, shifts, assignments |
| QR Attendance         | QR generation and validation        |
| Attendance            | Check-in, check-out, calculations   |
| Leave                 | Leave requests and approvals        |
| Attendance Correction | Correction requests and decisions   |
| Notification          | User notifications                  |
| Reporting             | Reports and dashboard summaries     |

## 8.2 Module Communication Diagram

```mermaid
flowchart TB
    ID["Identity"]
    EMP["Employee"]
    SCH["Schedule"]
    QR["QR Attendance"]
    ATT["Attendance"]
    LEAVE["Leave"]
    COR["Attendance Correction"]
    NOTIFY["Notification"]
    REPORT["Reporting"]

    ID --> EMP
    EMP --> SCH
    QR --> ATT
    SCH --> ATT
    ATT --> COR
    LEAVE --> ATT

    LEAVE --> NOTIFY
    COR --> NOTIFY
    ATT --> REPORT
    EMP --> REPORT
    SCH --> REPORT
```

## 8.3 Communication Rules

1. Each module owns its business rules.
2. Each module controls its own data.
3. Modules should communicate through public interfaces.
4. Avoid accessing another module's internal implementation.
5. Use application events for actions that happen after a business operation.
6. Use database transactions for operations that must succeed or fail together.

Example:

When an employee checks in:

- QR Attendance validates the QR token.
- Schedule provides the assigned work schedule.
- Attendance processes the check-in.
- Notification can send a confirmation if required.
- Reporting can use the saved attendance information.

All these operations happen inside one Laravel application.

---

# 9. API Architecture

## 9.1 API Overview

The frontend and backend will communicate using REST APIs.

Frontend:

- Next.js
- TypeScript
- API Client

Backend:

- Laravel
- REST API
- JSON responses

API Base URL:

```text
/api/v1
```

All API responses should use JSON.

## 9.2 API Request Flow

```mermaid
flowchart TD
    A["Next.js Frontend"] --> B["API Client"]
    B --> C["HTTP Request"]
    C --> D["Laravel API Route"]
    D --> E["Authentication"]
    E --> F["Permission Check"]
    F --> G["Form Request Validation"]
    G --> H["Controller"]
    H --> I["Application Use Case"]
    I --> J["Domain Logic"]
    J --> K["Repository"]
    K --> L[("Database")]

    L --> M["API Resource"]
    M --> N["JSON Response"]
    N --> A
```

## 9.3 API Naming Rules

Use:

- Lowercase URLs.
- Plural resource names.
- HTTP methods correctly.
- Versioned API URLs.
- Consistent JSON responses.

Examples:

```text
GET    /api/v1/employees
POST   /api/v1/employees
GET    /api/v1/employees/{id}
PUT    /api/v1/employees/{id}
DELETE /api/v1/employees/{id}
```

## 9.4 Main API Endpoints

### Authentication

| Method | Endpoint            | Purpose      |
| ------ | ------------------- | ------------ |
| POST   | /api/v1/auth/login  | Login        |
| POST   | /api/v1/auth/logout | Logout       |
| GET    | /api/v1/auth/me     | Current user |

### Employee Management

| Method | Endpoint                      | Purpose                |
| ------ | ----------------------------- | ---------------------- |
| GET    | /api/v1/employees             | Employee list          |
| POST   | /api/v1/employees             | Create employee        |
| GET    | /api/v1/employees/{id}        | Employee details       |
| PUT    | /api/v1/employees/{id}        | Update employee        |
| PATCH  | /api/v1/employees/{id}/status | Change employee status |

### Department Management

| Method | Endpoint                 | Purpose           |
| ------ | ------------------------ | ----------------- |
| GET    | /api/v1/departments      | Department list   |
| POST   | /api/v1/departments      | Create department |
| PUT    | /api/v1/departments/{id} | Update department |
| DELETE | /api/v1/departments/{id} | Delete department |

### Position Management

| Method | Endpoint               | Purpose         |
| ------ | ---------------------- | --------------- |
| GET    | /api/v1/positions      | Position list   |
| POST   | /api/v1/positions      | Create position |
| PUT    | /api/v1/positions/{id} | Update position |
| DELETE | /api/v1/positions/{id} | Delete position |

### Work Schedule Management

| Method | Endpoint                     | Purpose          |
| ------ | ---------------------------- | ---------------- |
| GET    | /api/v1/schedules            | Schedule list    |
| POST   | /api/v1/schedules            | Create schedule  |
| GET    | /api/v1/schedules/{id}       | Schedule details |
| PUT    | /api/v1/schedules/{id}       | Update schedule  |
| POST   | /api/v1/schedule-assignments | Assign schedule  |
| GET    | /api/v1/schedule-assignments | Assignment list  |

### QR Attendance

| Method | Endpoint                     | Purpose               |
| ------ | ---------------------------- | --------------------- |
| POST   | /api/v1/qr-sessions          | Generate QR session   |
| GET    | /api/v1/qr-sessions/current  | Get active QR session |
| POST   | /api/v1/attendance/check-in  | Employee check-in     |
| POST   | /api/v1/attendance/check-out | Employee check-out    |

### Attendance Management

| Method | Endpoint                      | Purpose            |
| ------ | ----------------------------- | ------------------ |
| GET    | /api/v1/attendance            | Attendance list    |
| GET    | /api/v1/attendance/{id}       | Attendance details |
| GET    | /api/v1/attendance/my-history | Employee history   |
| GET    | /api/v1/attendance/summary    | Attendance summary |

### Leave Management

| Method | Endpoint                            | Purpose              |
| ------ | ----------------------------------- | -------------------- |
| GET    | /api/v1/leave-types                 | Leave types          |
| POST   | /api/v1/leave-requests              | Submit leave request |
| GET    | /api/v1/leave-requests              | Leave request list   |
| GET    | /api/v1/leave-requests/{id}         | Request details      |
| POST   | /api/v1/leave-requests/{id}/approve | Approve request      |
| POST   | /api/v1/leave-requests/{id}/reject  | Reject request       |

### Attendance Correction

| Method | Endpoint                                    | Purpose            |
| ------ | ------------------------------------------- | ------------------ |
| POST   | /api/v1/attendance-corrections              | Submit correction  |
| GET    | /api/v1/attendance-corrections              | Correction list    |
| GET    | /api/v1/attendance-corrections/{id}         | Correction details |
| POST   | /api/v1/attendance-corrections/{id}/approve | Approve correction |
| POST   | /api/v1/attendance-corrections/{id}/reject  | Reject correction  |

### Holiday Management

| Method | Endpoint              | Purpose        |
| ------ | --------------------- | -------------- |
| GET    | /api/v1/holidays      | Holiday list   |
| POST   | /api/v1/holidays      | Create holiday |
| PUT    | /api/v1/holidays/{id} | Update holiday |
| DELETE | /api/v1/holidays/{id} | Delete holiday |

### Reports

| Method | Endpoint                   | Purpose           |
| ------ | -------------------------- | ----------------- |
| GET    | /api/v1/reports/attendance | Attendance report |
| GET    | /api/v1/reports/late       | Late report       |
| GET    | /api/v1/reports/absent     | Absence report    |
| GET    | /api/v1/reports/leave      | Leave report      |

Note: These are proposed API endpoints. Their final request and response structures will be defined in the API Specification document.

## 9.5 Standard API Response

### Success Response

```json
{
  "success": true,
  "message": "Employee created successfully.",
  "data": {
    "id": 1,
    "employee_code": "EMP001",
    "name": "John"
  }
}
```

### Error Response

```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": {
    "email": ["The email field is required."]
  }
}
```

### Common HTTP Status Codes

| Status | Meaning                            |
| ------ | ---------------------------------- |
| 200    | Request successful                 |
| 201    | Resource created                   |
| 204    | Request successful with no content |
| 400    | Bad request                        |
| 401    | Unauthorized                       |
| 403    | Forbidden                          |
| 404    | Resource not found                 |
| 422    | Validation error                   |
| 500    | Internal server error              |

---

# 10. Authentication and Authorization Design

## 10.1 Authentication

The system must authenticate users before allowing access to protected features.

The authentication method will be selected during technical design.

Possible options:

- Laravel Sanctum with secure cookies.
- Laravel Sanctum with API tokens.

The final choice must consider how the Next.js frontend and Laravel backend will be hosted.

## 10.2 Authorization

The system will use Role-Based Access Control (RBAC).

Main roles:

- ADMIN
- HR_MANAGER
- EMPLOYEE

Permissions will control access to system features.

Example:

| Permission             | Admin | HR  | Employee |
| ---------------------- | ----- | --- | -------- |
| View employees         | Yes   | Yes | No       |
| Create employees       | Yes   | Yes | No       |
| Manage schedules       | Yes   | Yes | No       |
| Check in               | No    | No  | Yes      |
| View own attendance    | Yes   | Yes | Yes      |
| View all attendance    | Yes   | Yes | No       |
| Approve leave          | Yes   | Yes | No       |
| Approve correction     | Yes   | Yes | No       |
| View reports           | Yes   | Yes | No       |
| Manage system settings | Yes   | No  | No       |

Actual permissions must also be checked by the backend, not only hidden in the frontend.

---

# 11. QR Code Attendance Design

## 11.1 QR Code Process

The system will use rotating QR codes.

Basic process:

1. Authorized system screen requests an active QR session.
2. Backend generates a secure random token.
3. Backend stores the token and expiration time.
4. Frontend displays the QR code.
5. QR token expires after the configured time.
6. Backend generates a new token.
7. Employee scans the QR code.
8. Backend validates the token.
9. Backend processes attendance.

## 11.2 QR Security Rules

- QR tokens must be unpredictable.
- QR tokens must expire.
- Expired tokens must be rejected.
- Tokens must be validated by the backend.
- Employees cannot change attendance times through the frontend.
- Duplicate attendance actions must be prevented.
- Attendance records must be linked to authenticated employees.

The QR code should contain a secure token, not sensitive employee information.

The QR rotation interval and additional office-location security rules still need confirmation.

---

# 12. Attendance Calculation Design

The Attendance Module will calculate employee attendance based on assigned work schedules.

## 12.1 Late Calculation

Example:

- Shift start: 08:00
- Grace period: 15 minutes
- Allowed time: 08:15
- Check-in: 08:20
- Late minutes: 5

Rule:

Late Minutes = Check-in Time - Allowed Check-in Time

If check-in time is before or equal to allowed time, late minutes are zero.

## 12.2 Working Hours

The system will calculate working time using check-in and check-out records.

Basic calculation:

Working Minutes = Check-out Time - Check-in Time

Break time and overtime rules must be confirmed before final implementation.

## 12.3 Overnight Shifts

Example:

- Shift start: 22:00
- Shift end: 06:00 next day

The attendance record must use the assigned work date.

The system must not treat the next day's check-out as a new attendance session.

---

# 13. Database and Data Flow Design

The database will be shared by the Laravel modules, but each module will own its business data.

Main data groups:

| Module        | Main Data                              |
| ------------- | -------------------------------------- |
| Identity      | Users, roles, permissions              |
| Employee      | Employees, departments, positions      |
| Schedule      | Work schedules, shifts, assignments    |
| QR Attendance | QR sessions, QR tokens                 |
| Attendance    | Attendance records, attendance history |
| Leave         | Leave types, leave requests            |
| Correction    | Attendance correction requests         |
| Notification  | Notifications                          |
| Reporting     | Report queries and summaries           |

Database technology is not finalized yet.

PostgreSQL and MySQL are both possible options.

## 13.1 Data Flow Example

Employee check-in:

```text
Employee
   |
   v
Next.js Frontend
   |
   v
Laravel API
   |
   v
QR Token Validation
   |
   v
Schedule Lookup
   |
   v
Attendance Calculation
   |
   v
Save Attendance Record
   |
   v
Database
   |
   v
Return JSON Response
   |
   v
Next.js Frontend
   |
   v
Show Success Message
```

---

# 14. Security Design

The system must protect employee and attendance information.

Security requirements:

1. Store passwords using secure hashing.
2. Authenticate all protected API requests.
3. Check user permissions on the backend.
4. Validate all incoming data.
5. Protect against SQL injection.
6. Protect against unauthorized access.
7. Use HTTPS in production.
8. Protect QR tokens.
9. Prevent duplicate attendance actions.
10. Keep audit history for important changes.
11. Protect sensitive employee information.
12. Use secure file upload validation.
13. Apply rate limits to sensitive API endpoints.

---

# 15. Error Handling Design

The system must return clear error messages.

Examples:

| Situation                 | Expected Message                        |
| ------------------------- | --------------------------------------- |
| Invalid login             | Invalid email or password               |
| Expired QR                | QR code has expired                     |
| Invalid QR                | Invalid QR code                         |
| Duplicate check-in        | You have already checked in             |
| Missing schedule          | No work schedule found                  |
| Inactive account          | Your account is inactive                |
| Unauthorized action       | You do not have permission              |
| Invalid leave dates       | Please check your leave dates           |
| Request already processed | This request has already been processed |

Errors should be handled consistently in the backend and frontend.

---

# 16. Non-Functional Design

## 16.1 Performance

- Normal pages should load within 3 seconds under expected usage.
- Attendance actions should return within 2 seconds under normal conditions.
- Use database indexes for frequently searched fields.
- Use pagination for large lists.
- Avoid unnecessary database queries.

## 16.2 Reliability

- Use database transactions for important operations.
- Prevent duplicate attendance records.
- Validate all business operations.
- Keep database backups.
- Handle unexpected errors safely.

## 16.3 Maintainability

- Use clear module boundaries.
- Keep business logic outside controllers.
- Use reusable services.
- Follow consistent naming rules.
- Write tests for important business rules.
- Keep technical documentation updated.

## 16.4 Usability

- Support desktop and mobile devices.
- Use clear forms and messages.
- Show loading states.
- Show validation errors.
- Make attendance actions easy to understand.

---

# 17. Deployment Architecture

The production system will contain:

- Next.js Frontend
- Laravel Backend
- Database Server
- File Storage
- HTTPS
- Web Server or Reverse Proxy

Proposed deployment diagram:

```mermaid
flowchart TB
    USER["Users"]
    DNS["Domain / DNS"]
    PROXY["Nginx / HTTPS"]

    subgraph SERVER["Application Hosting"]
        NEXT["Next.js Application"]
        LARAVEL["Laravel Application"]
        QUEUE["Laravel Queue Worker"]
        SCHEDULER["Laravel Scheduler"]
    end

    DB[("PostgreSQL / MySQL")]
    STORAGE["File Storage"]

    USER --> DNS
    DNS --> PROXY
    PROXY --> NEXT
    NEXT <--> LARAVEL
    LARAVEL --> DB
    LARAVEL --> STORAGE
    LARAVEL --> QUEUE
    SCHEDULER --> LARAVEL
    QUEUE --> DB
```

The final hosting provider and server configuration will be decided during deployment planning.

---

# 18. Testing Design

The system will use different testing levels.

| Testing Level           | What to Test                    |
| ----------------------- | ------------------------------- |
| Unit Testing            | Business calculations and rules |
| Feature Testing         | API endpoints                   |
| Integration Testing     | Communication between modules   |
| Authorization Testing   | Role and permission checks      |
| Security Testing        | API and QR security             |
| UI Testing              | Forms and user interactions     |
| User Acceptance Testing | Real business workflows         |

Important test cases:

- Employee check-in with valid QR.
- Employee check-in with expired QR.
- Duplicate check-in.
- Late calculation.
- Overnight shift calculation.
- Leave approval.
- Leave rejection.
- Attendance correction approval.
- Attendance correction rejection.
- Unauthorized access.

---

# 19. Implementation Strategy

The system should be developed in stages.

| Phase | Module        | Main Tasks                                        |
| ----- | ------------- | ------------------------------------------------- |
| 1     | Foundation    | Laravel setup, Next.js setup, database connection |
| 2     | Identity      | Authentication, roles, permissions                |
| 3     | Employee      | Employee, department, position management         |
| 4     | Schedule      | Shifts, work schedules, assignments               |
| 5     | QR Attendance | QR generation and validation                      |
| 6     | Attendance    | Check-in, check-out, calculations                 |
| 7     | Leave         | Leave requests and HR approval                    |
| 8     | Correction    | Attendance correction workflow                    |
| 9     | Holiday       | Holiday management                                |
| 10    | Reporting     | Dashboard and reports                             |
| 11    | Testing       | Unit, feature and integration tests               |
| 12    | Deployment    | Production setup and release                      |

Each phase should be tested before moving to the next phase.

---

# 20. Technical Decisions Still Required

The following decisions must be confirmed before final implementation:

1. Database: PostgreSQL or MySQL?
2. Authentication: Sanctum cookies or API tokens?
3. QR expiration: How many seconds?
4. QR location: Office display or another method?
5. Attendance security: GPS, Wi-Fi, or QR only?
6. Break calculation: Fixed breaks or flexible breaks?
7. Overtime: Will the first version support overtime?
8. Missed check-out: How should the system handle it?
9. Notifications: In-app only or email as well?
10. Deployment: Which hosting environment will be used?

---

# 21. System Design Summary

| Area                | Design                     |
| ------------------- | -------------------------- |
| Frontend            | Next.js + TypeScript       |
| Backend             | Laravel + PHP              |
| Architecture        | Modular Monolith           |
| Communication       | REST API                   |
| Database            | PostgreSQL / MySQL         |
| Authentication      | To be finalized            |
| Authorization       | Role-Based Access Control  |
| Attendance          | Rotating QR Code           |
| Late Calculation    | Grace Period               |
| Leave Approval      | HR Manager                 |
| Correction Approval | HR Manager                 |
| Work Schedules      | Fixed, Rotating, Overnight |
| Testing             | Unit, Feature, Integration |
| Deployment          | To be finalized            |

---

# 22. Document Status

**Document:** System Design Document  
**Version:** 1.0  
**Status:** Initial Draft - Requires Review

**Previous Documents:**

- 1.  Project Planning
- 2.  Software Requirements Specification (SRS)
- 3.  Domain-Driven Design (DDD) Analysis

**Next Step:** Database Design and Entity Relationship Diagram (ERD)
