# Project Planning Document

## 1. Project Information

**Project Name:** Employee Attendance Management System

**Project Type:** Web-Based Application

**Architecture:** Laravel Monolith

**Frontend:** Next.js + TypeScript

**Backend:** Laravel + PHP

**Target Users:** Admin, HR Manager, and Employees

**Organization:** Single Organization

## 2. Project Background

Many organizations still use manual methods to manage employee attendance. For example, they use paper records or spreadsheets to record employee check-in and check-out times.

These methods can take a lot of time and may cause mistakes. It is also difficult to manage employee leave, work schedules, and attendance reports.

This project aims to build a web-based Attendance Management System to make attendance management easier, faster, and more accurate.

## 3. Problem Statement

The organization may face several problems with its current attendance process:

- Recording attendance manually takes time.
- It is difficult to check employee attendance records.
- Employees may have different work schedules.
- Managing leave requests takes time.
- It is difficult to calculate late arrivals.
- Attendance reports are not easy to prepare.
- Employees cannot easily request attendance corrections.

The system will help solve these problems.

## 4. Project Objectives

The main goals of this project are:

1. To make employee attendance management easier.
2. To allow employees to check in and check out using QR codes.
3. To record attendance automatically.
4. To calculate late arrivals based on work schedules and grace periods.
5. To manage employee leave requests and approvals.
6. To manage different work schedules and shifts.
7. To allow employees to request attendance corrections.
8. To provide attendance reports for HR and Admin.

## 5. Project Scope

### 5.1 In Scope

The system will include the following features:

- User login and access control.
- Employee management.
- Department and position management.
- Work schedule and shift management.
- Rotating QR code attendance.
- Automatic late calculation.
- Attendance history.
- Leave request and approval.
- Attendance correction requests.
- Holiday management.
- Attendance reports.
- Dashboard and summary information.

### 5.2 Out of Scope

The first version will not include:

- Payroll calculation.
- Salary payment.
- Recruitment management.
- Employee performance evaluation.
- Multiple organization management.
- Biometric attendance devices.

## 6. Target Users

The system will have three main user roles.

### Admin

- Manage all system settings.
- Manage users and permissions.
- Manage employees and departments.
- View all system reports.

### HR Manager

- Manage employee information.
- Manage work schedules.
- View employee attendance.
- Approve or reject leave requests.
- Approve or reject attendance correction requests.
- Generate attendance reports.

### Employee

- View personal information.
- Scan QR codes to check in and check out.
- View personal attendance history.
- Submit leave requests.
- Submit attendance correction requests.
- View leave request status.

## 7. Main Business Decisions

The project will follow these rules:

1. **QR Code:** The system will use rotating QR codes with short expiration times.
2. **Late Calculation:** The system will use a grace period before marking an employee as late.
3. **Leave Approval:** HR Manager will review and approve or reject leave requests.
4. **Work Schedules:** The system will support fixed, rotating, and overnight shifts.
5. **Attendance Correction:** Employees must provide a reason when requesting an attendance correction. HR must review the request.
6. **Audit History:** The system will keep records of important changes and approvals.

## 8. Technology Stack

| Part                 | Technology    |
| -------------------- | ------------- |
| Frontend             | Next.js       |
| Programming Language | TypeScript    |
| Styling              | Tailwind CSS  |
| Backend              | Laravel       |
| Backend Language     | PHP           |
| Database             | To be decided |
| API                  | REST API      |
| Architecture         | Monolith      |
| Version Control      | Git           |
| API Testing          | Postman       |

## 9. Project Milestones

| Phase | Main Tasks                 |
| ----- | -------------------------- |
| 1     | Project Planning           |
| 2     | Requirement Analysis (SRS) |
| 3     | Domain Analysis (DDD)      |
| 4     | System Design              |
| 5     | Database Design            |
| 6     | UI/UX Design               |
| 7     | Backend Development        |
| 8     | Frontend Development       |
| 9     | Testing                    |
| 10    | Deployment                 |

## 10. Expected Results

After completing this project, the organization should be able to:

- Manage employee information in one system.
- Record employee attendance using QR codes.
- Calculate late arrivals automatically.
- Manage employee work schedules.
- Handle leave requests and approvals.
- Correct attendance records with proper approval.
- View and generate attendance reports.

The final result will be a web-based system that helps the organization manage employee attendance more easily and accurately.

## 11. Project Success Criteria

The project will be considered successful when:

- Users can log in with the correct permissions.
- Employees can successfully check in and check out.
- QR codes expire and rotate correctly.
- Attendance records are saved accurately.
- Late calculations follow the assigned work schedule.
- HR can approve or reject leave requests.
- HR can review attendance correction requests.
- Reports show correct attendance information.
