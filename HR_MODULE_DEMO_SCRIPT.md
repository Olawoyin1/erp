# HR Module — Complete Demo Script

> **Purpose:** A presenter's walkthrough of every section in the HR module, with exact form field names, validation rules, example values, and what each action produces. Use this to demo the system to a client, train a new administrator, or write user documentation.

---

## Table of Contents

1. [Module Overview](#1-module-overview)
2. [Employees — Directory](#2-employees--directory)
3. [Employees — Register New Personnel](#3-employees--register-new-personnel)
4. [Employees — Employee Profile](#4-employees--employee-profile)
5. [Recruitment — Job Postings](#5-recruitment--job-postings)
6. [Recruitment — Candidates](#6-recruitment--candidates)
7. [Onboarding](#7-onboarding)
8. [Leave Management](#8-leave-management)
9. [Attendance & Timesheets](#9-attendance--timesheets)
10. [Deployment](#10-deployment)
11. [Payroll — Salary Structures](#11-payroll--salary-structures)
12. [Payroll — Payroll Runs](#12-payroll--payroll-runs)
13. [Payroll — Payslips](#13-payroll--payslips)
14. [Training & Certifications](#14-training--certifications)
15. [Grievances & Discipline](#15-grievances--discipline)
16. [HR Documents](#16-hr-documents)
17. [HR Tasks](#17-hr-tasks)
18. [HR Reports](#18-hr-reports)
19. [End-to-End Lifecycle Walkthrough](#19-end-to-end-lifecycle-walkthrough)
20. [Form Field Reference — All Fields & Examples](#20-form-field-reference--all-fields--examples)

---

## 1. Module Overview

The HR module covers the complete employee lifecycle — from hiring a candidate through to payroll, leave, deployment, training, and eventual offboarding. All sections live under the **HR** menu in the left navigation bar.

The module is **permission-driven**. What a user sees and what actions they can take depend on the roles assigned to their account. During this demo we assume a full HR Administrator account that holds all HR permissions.

---

## 2. Employees — Directory

**Navigation:** HR → Employees

### What you see on arrival

The page opens to a searchable, filterable directory of all personnel. Each row shows:

| Column | What it contains |
|---|---|
| Employee ID | Auto-generated code, e.g. `EMP-0042`. Clicking it opens the profile. |
| Employee | Photo avatar + full name |
| Position | Job title |
| Department | Assigned department |
| Project | Current project reference |
| Reporting Manager | Direct supervisor |
| Status | Active / Probation / On Leave / Deactivated |
| Date Joined | Hire date |
| Actions | Eye icon (view profile) + three-dot menu |

### Toolbar actions

- **Search** — Type in the search box to filter by employee ID, name, or position. Results update automatically after a 400 ms pause.
- **Filter** — Opens a side drawer with two filters:
  - *Status* — All statuses / Active / Probation / On Leave / Deactivated
  - *Department* — Loaded from the system; all departments are listed.
  - **Example:** Set Status = "Probation", Department = "Engineering" → click Apply. Only employees on probation in Engineering appear.
- **Export** — Downloads the current filtered list as a CSV file (`employees.csv`). Requires the `hr.employee.export` permission.
- **Upload** — Bulk-imports employees from a CSV or Excel file. Opens the import dialog with a template download link.
- **+ Employee** — Opens the Register New Personnel drawer.

### Three-dot row menu (per employee)

The options shown depend on the employee's status and the user's permissions:

| Option | When visible | What it does |
|---|---|---|
| Edit Employee | Status ≠ Deactivated | Opens the edit form pre-filled with current data |
| Assign Manager | Status ≠ Deactivated | Opens a drawer to change the reporting manager |
| Confirm Probation | Status = Probation | Moves the employee to Active; records the confirmation date |
| Deactivate Employee | Status ≠ Deactivated | Prompts for a reason, then marks the employee inactive |
| Reactivate Employee | Status = Deactivated | Marks the employee Active again; login stays disabled until admin re-enables it |

---

## 3. Employees — Register New Personnel

**How to reach:** HR → Employees → **+ Employee** button

This opens a **side drawer** titled "Register New Personnel Member." All data entered here creates a permanent employee record. Fields marked with an asterisk (*) are required.

---

### Section 1 — Profile Photo

| Field | Type | Notes |
|---|---|---|
| Profile photo | File upload | PNG or JPG only. Max size not enforced at the form but server enforces upload size. |

**How it works:** Click "Upload photo." A file picker opens. After choosing a file, a preview appears next to the avatar. If you change your mind, click "Remove." On a new employee the photo is uploaded after the record is created. On an edit form it uploads immediately on file selection.

---

### Section 2 — Identity

| Field | Type | Required | Example | Validation |
|---|---|---|---|---|
| Full legal name | Text input | ✅ | `Angela Amara Davids` | Cannot be empty |
| Generated ID | Read-only text | — | `Assigned on save` | Filled automatically on creation |
| Email address | Email input | ✅ (new only) | `angela@pgsl.ng` | Must match `name@domain.tld` format; cannot be changed after creation |
| Phone number | Text input | ✅ | `+2348012345678` | Cannot be empty |
| Assigned position | Text input | ✅ | `Senior Mechanical Engineer` | Cannot be empty |

> **Demo tip:** Point out that the email field is disabled when editing an existing employee. The email is the system login credential and cannot be changed from this form.

---

### Section 3 — Organisational Assignment

| Field | Type | Required | Example | Notes |
|---|---|---|---|---|
| Department | Searchable dropdown | ✅ | `Engineering` | Loaded from active departments. Shows "Loading departments…" while fetching. |
| Employment type | Dropdown | — | `Full-time` | Options: Full-time, Part-time |
| Contract type | Dropdown | ✅ | `Permanent` | Options: Permanent, Contract, Temporary |
| Grade | Searchable dropdown | — | `Grade 7` | Pulled from active salary structures. Changing it requires payroll authority (`hr.payroll.update`). If you lack this permission the field is disabled and shows the note: *"Changing the grade needs payroll authority."* |
| Hiring / reporting manager | Employee picker | — | `James Okafor` | A live-search field. Start typing a name and the system fetches matching active employees. The current employee is excluded from the list when editing. |

---

### Section 4 — Dates

| Field | Type | Required | Example | Validation |
|---|---|---|---|---|
| Date joined | Date picker | ✅ | `2024-03-01` | Cannot be empty |
| Probation end date | Date picker | — | `2024-09-01` | Must be on or after Date joined. Drives the probation confirmation reminder. |
| Contract end date | Date picker | Conditional | `2025-02-28` | Only shown when Contract type ≠ Permanent. Must be on or after Date joined. Once set, it cannot be cleared on subsequent edits. |

---

### Section 5 — Salary

| Field | Type | Required | Example | Validation |
|---|---|---|---|---|
| Official base salary (₦) | Number input | — | `850000` | Plain naira amount. Accepts decimals up to 2 places (e.g. `850000.50`). Changing it requires payroll authority. |

> The salary is stored in kobo internally (integer). The form converts to and from naira for display.

---

### Section 6 — Status & Notes

| Field | Type | Notes |
|---|---|---|
| Status | Read-only text | Always "Probation" for a new employee. Every new hire starts on probation automatically. |
| General notes | Multi-line text area | Optional. For basic evaluation commentary. Only visible to users with `hr.employee.view-sensitive` or `hr.payroll.view`. |

---

### Section 7 — Personal Details (expandable, optional)

Click **"Add personal details (optional)"** to expand this section. These fields are hidden in a collapsed block to keep the form clean.

| Field | Type | Example | Notes |
|---|---|---|---|
| Date of birth | Date picker | `1990-07-15` | Cannot be a future date. |
| Country / Nationality | Searchable dropdown | `Nigeria` | Lists all countries from the country-state-city library. Selecting a country resets the State field. |
| State | Dropdown or free text | `Lagos` | Shows a dropdown populated with states for the selected country. For countries with no state data, falls back to a free-text input. |
| Address | Text input | `12 Ozumba Mbadiwe Ave, V/I` | — |
| Next of kin | Three inline inputs | Name: `David Davids`, Relationship: `Husband`, Phone: `+2348098765432` | All three must be filled together — entering one or two without the third triggers the error: *"Enter the name, relationship and phone of the next of kin, or leave all three empty."* |

---

### Submit button

**"Register Personnel"** (or **"Save Changes"** when editing).

On success: drawer closes, a green toast reads `Employee EMP-0042 registered.` and the table refreshes.

On failure: a red banner appears at the top of the form with the server's error message, and any field-level errors appear directly under the relevant field in red.

---

## 4. Employees — Employee Profile

**Navigation:** Click an Employee ID or the eye icon on any row.

### Profile header

Shows the employee's avatar, full name, position, ID, status pills (Active/Probation/On Leave/Deactivated), department pill, contract type pill, and grade pill.

**Quick action buttons across the top:**
- **Email** — Opens the system mail client addressed to the employee's email.
- **Deploy** — Navigates to the Deployment page with this employee pre-selected (requires `hr.deployment.create`).
- **Edit Profile** — Opens the Edit Staff Credential drawer (same form fields as registration, pre-filled).

**Secondary action buttons below:**
- Assign Manager
- Link User Account — connects a system login to this employee record (required for clocking in and HR notifications).
- Confirm Probation
- Deactivate / Reactivate

**Info bar:** EMAIL · PHONE · LOCATION (from active deployment) · CURRENT PROJECT · HIRE DATE · MANAGER

---

### Profile tabs

#### Personal
Displays full name, ID, email, phone, date of birth, nationality, state, address, and next of kin.
Sensitive fields (date of birth, nationality, state, address, next of kin) show **"Restricted"** to users without `hr.employee.view-sensitive` or `hr.payroll.view`.

#### Employment
Position, department, grade, contract type, hire date, reporting manager, probation end date, contract end date, base salary (shown as "Restricted" if no payroll access), confirmation date, deactivation reason (if applicable), linked user account.

#### Certification & Training
Lists all certifications with certificate name, issue date, expiry date, and a download button. The **+ Add Certification** button opens a modal:

| Field | Required | Example |
|---|---|---|
| Certificate name | ✅ | `NEBOSH International General Certificate` |
| Issued date | ✅ | `2023-04-10` |
| Expires date | — | `2026-04-09` |
| Certificate file (PDF/PNG/JPG) | ✅ | Upload the scanned certificate |

#### Leave History
Paginated list of all leave requests for this employee: leave type, start date, end date, days, status (Pending/Approved/Declined).

#### Payroll (requires `hr.payroll.view`)
Shows the employee's linked salary structure (job title, level, basic salary, housing allowance, transport allowance, gross pay) and their three most recent payslips. Each payslip has a download button.

#### Projects
All project deployments for this employee: project name, site, role, start date, end date, status.

#### Documents
All uploaded HR documents. Buttons:
- **Upload document** — attaches a file to this employee's record.
- **Download** icon — opens the file in a new tab.
- **Verify** button — marks the document verified (requires `hr.onboarding.verify`).

---

## 5. Recruitment — Job Postings

**Navigation:** HR → Recruitment → Job Postings tab

### What the table shows

| Column | Example |
|---|---|
| Job ID | `JP-0012` |
| Position | `Structural Engineer` |
| Department | `Engineering` |
| Location | `Lagos Office` |
| Applications Received | `14` |
| Filled | `0 / 2` (filled / total vacancies) |
| Type | `Full-time` |
| Status | Open / Paused / Interviewing / Closed |

### Create a job opening

Click **+ Create Job Opening**. A drawer opens.

| Field | Required | Example | Notes |
|---|---|---|---|
| Position | ✅ | `Structural Engineer` | Cannot be empty |
| Department | ✅ | `Engineering` | Searchable dropdown, loaded from server |
| Hiring supervisor | ✅ | `James Okafor` | Employee picker — search active employees |
| Employment type | ✅ | `Full-time` | Full-time / Part-time / Contract / Internship |
| Location | ✅ | `Lagos Office` | Searchable dropdown, loaded from server |
| Salary range | ✅ | `₦350,000 – ₦500,000 / month` | Free text |
| Closing date | — | `2025-06-30` | Date picker |
| Vacancies | ✅ | `2` | Whole number ≥ 1. If editing and 1 hire was already made, cannot be set below 1. |
| Job description details | — | `You will be responsible for…` | Multi-line text, 5-row textarea |
| Mandatory requirements | — | `Minimum 5 years experience…` | Multi-line text, 5-row textarea |

**On save:** Toast reads `Job opening JP-0012 created`. The row appears in the table with status "Open".

### Row actions (three-dot menu)

| Action | Visible when | What happens |
|---|---|---|
| Edit Position | Status ≠ Closed | Opens the edit form pre-filled |
| Pause Recruitment | Status = Open | Prompts for a pause reason → status changes to Paused |
| Continue Recruitment | Status = Paused | Status changes back to Open, no prompt needed |
| Close Job Opening | Status = Open / Paused / Interviewing | Prompts for a close reason → status changes to Closed. No new candidates can be added to a closed posting. |

### View drawer
Clicking the eye icon opens a read-only drawer showing all fields plus total applications received and vacancies filled. The same action buttons appear in the drawer footer.

---

## 6. Recruitment — Candidates

**Navigation:** HR → Recruitment → Candidates tab

### Pipeline stages (in order)

```
Applied → Screening → Assessment → Interview → Offer → Hired → (Onboarding → Employee)
                                                               ↓
                                                           Rejected (from any stage up to Offer)
```

### Add a candidate

Click **+ Add Candidate**.

| Field | Required | Example | Notes |
|---|---|---|---|
| Applied position | ✅ | `JP-0012 - Structural Engineer` | Dropdown populated with **open** job postings only |
| Full name | ✅ | `Chukwuemeka Eze` | — |
| Email | ✅ | `emeka.eze@email.com` | Must be a valid email |
| Phone number | ✅ | `+2348023456789` | Cannot be empty |
| Location | — | `Abuja, Nigeria` | — |
| Experience | — | `6 years` | Free text |
| Recruiter | — | `Janet Okoro` | Employee picker |
| Professional summary | — | `Experienced structural engineer…` | Multi-line textarea |

**On save:** Toast reads `Candidate CND-0031 added`. The row appears with stage "Applied".

### Advance a candidate through stages

Each stage has a named advance action:

| Current stage | Advance button label |
|---|---|
| Applied | Move to Screening |
| Screening | Move to Assessment |
| Assessment | Move to Interview |
| Interview | Send Offer |
| Offer | Mark as Hired |

The advance action is available both from the row's three-dot menu and from the candidate view drawer footer.

When a candidate is advanced to **Hired**, the system automatically creates an onboarding case for them.

### Reject a candidate

Available from any stage from Applied through Offer.

A modal titled **"Reject Candidate?"** appears asking for a reason (required, free text). The candidate is then shown as "Rejected" and removed from the active pipeline. The rejection reason is recorded for audit.

### Import candidates

Click **Upload** to import many candidates at once from a CSV or Excel file. A template is available to download.

### View candidate drawer

Clicking the eye opens a detailed drawer showing all profile fields, their current stage, any uploaded documents (with individual download buttons), and an upload button for new documents.

If the candidate is Hired but onboarding has not started, a blue info banner reads: *"Onboarding has not been started. Start it to track the checklist and documents before this candidate becomes an employee."* The drawer footer shows a **Start Onboarding** button.

If the candidate has been converted to an employee, a green banner links to their employee profile.

---

## 7. Onboarding

**Navigation:** HR → Onboarding

### Stat cards (top of page)

| Card | Meaning |
|---|---|
| Completed | Onboarding finished, ready to convert to employee |
| In Progress | Currently going through onboarding |
| Pending Onboarding | Has not started yet |
| Converted | Already converted to an employee |

### Onboarding table

Each row shows the candidate's ID, name, position, department, start date, a progress bar (% complete), and onboarding status.

**Status values:** Pending → In Progress → Completed → Converted

### View an onboarding case

Click the eye icon on any row. A drawer opens with three tabs:

#### Onboarding Checklist tab
Shows every task that is part of the onboarding checklist. Each item shows the task title and either a green tick (done) or a grey X (not done). Overdue items are highlighted red.

> Tasks are marked done from the HR → Tasks page, not from here. This tab is read-only.

#### Documents Registry tab
Shows all documents uploaded for this candidate. For each document:
- File name and MIME type
- **Open** button (downloads the file from cloud storage)
- **Verify** button (marks the document verified, requires permission)
- Status pill: Verified (green) or Pending Verification (amber)

The **Upload document** link at the top allows uploading additional files directly.

#### Safety Check tab
Shows offshore travel document compliance:
- Overall cleared / not cleared banner
- Document-by-document breakdown with status: Valid, Expiring Soon, Expired, Pending Verification, Rejected, Not Recorded
- Expiry dates shown inline
- Sourced from HSE Offshore Travel Documents

### Advance onboarding status

The strip at the top of the drawer shows the current status and an **advance button** (e.g. "Mark In Progress", "Mark Completed"). This requires `hr.onboarding.update`.

### Convert to Employee

When the onboarding status is Completed and the candidate is eligible, a **Convert to Employee** button appears in the drawer. Clicking it opens the **Convert Candidate Drawer**:

| Field | Required | Example | Notes |
|---|---|---|---|
| Position | — | `Structural Engineer` | Pre-filled from the job posting |
| Contract type | ✅ | `Permanent` | Permanent / Contract / Temporary |
| Employment type | ✅ | `Full-time` | — |
| Grade | — | `Grade 6` | From active salary structures |
| Reporting manager | — | `James Okafor` | Employee picker |
| Hire date | ✅ | `2025-03-01` | Defaults to today |
| Base salary (₦) | ✅ | `600000` | Must be a valid naira amount |

Optional personal details (date of birth, nationality, state, address) can be pre-filled here too by expanding the section.

On conversion: a new employee record is created (`EMP-0043`), the candidate is marked Converted, and a link to the employee profile appears in the onboarding drawer.

---

## 8. Leave Management

**Navigation:** HR → Leave Management

### Stat cards

Shows total leave requests, pending approvals, approved leaves, and declined leaves.

### Leave request table

| Column | Example |
|---|---|
| Employee | Fatima Yusuf |
| Leave type | Annual Leave |
| Start date | 2025-04-07 |
| End date | 2025-04-11 |
| Days | 5 |
| Reason | Family vacation |
| Status | Pending / Approved / Declined |

### Filter drawer fields

| Field | Example |
|---|---|
| Status | Pending |
| Leave type | Annual Leave |
| Leave falls on or after | 2025-04-01 |
| Leave starts on or before | 2025-04-30 |

### Apply for leave

Click **+ Apply for Leave**. A drawer opens (also accessible by employees from their own dashboard).

| Field | Required | Example |
|---|---|---|
| Employee | ✅ | `Fatima Yusuf` |
| Leave type | ✅ | `Annual Leave` |
| Start date | ✅ | `2025-04-07` |
| End date | ✅ | `2025-04-11` |
| Reason | — | `Family vacation` |

### Approve or decline

From the row three-dot menu or view drawer:

- **Approve** — Immediately marks the request Approved. No reason required. The employee's leave balance is deducted.
- **Decline** — Opens a modal requiring a reason (required). The request is marked Declined and the reason is recorded.
- **Request Changes** — Prompts for a note asking the employee to amend and resubmit.

### Holidays drawer

A **Holidays** button in the toolbar opens a side drawer listing all public holidays configured in the system, with their dates and names. This is managed by administrators from Administration settings.

---

## 9. Attendance & Timesheets

**Navigation:** HR → Attendance

Shows a timesheet view of clock-in / clock-out records. Managers can log attendance manually using the **Log Attendance** button which opens a drawer:

| Field | Required | Example |
|---|---|---|
| Employee | ✅ | `Michael Adeyemi` |
| Date | ✅ | `2025-03-20` |
| Clock in time | ✅ | `08:02` |
| Clock out time | — | `17:15` |
| Notes | — | `Remote day` |

The table is filterable by employee, department, and date range. Export produces a CSV of all timesheet entries within the filtered range.

---

## 10. Deployment

**Navigation:** HR → Deployment

### Stat cards
Active Deployments · Completed Deployments · On Hold · Total Man-Days

### Deployment table

| Column | Example |
|---|---|
| Employee | Michael Adeyemi |
| Site | Bonny Island Platform |
| Project | Egina Deep Water |
| Deployment type | Rotation |
| Start date | 2025-01-15 |
| Rotation out | 2025-02-15 |
| Status | Active / On Hold / Completed |

### Create a deployment

Click **+ Deployment** (or arrive from an employee profile via the Deploy button).

| Field | Required | Example | Notes |
|---|---|---|---|
| Employee | ✅ | `Michael Adeyemi` | Employee picker. Pre-filled if opened from a profile. |
| Site / Location | ✅ | `Bonny Island Platform` | Searchable dropdown |
| Project | — | `Egina Deep Water` | Searchable dropdown |
| Deployment type | ✅ | `Rotation` | Full-Time / Rotation / Temporary |
| Start date | ✅ | `2025-01-15` | — |
| Rotation out / End date | — | `2025-02-15` | Required for Rotation type |
| Notes | — | `28-day rotation, medically cleared` | — |

### Row actions

| Action | When |
|---|---|
| Edit | Any status |
| Put on Hold | Status = Active |
| Mark Active | Status = On Hold |
| Mark Complete | Status = Active or On Hold |
| Download record | Any status |

---

## 11. Payroll — Salary Structures

**Navigation:** HR → Payroll → Salary Structures tab

A salary structure defines the standard pay components for a particular job title and grade level.

### Create a salary structure

Click **+ New Structure**.

| Field | Required | Example |
|---|---|---|
| Job title | ✅ | `Senior Mechanical Engineer` |
| Level / Grade | ✅ | `Grade 7` |
| Basic salary (₦) | ✅ | `850000` |
| Housing allowance (₦) | — | `200000` |
| Transport allowance (₦) | — | `100000` |
| Utility allowance (₦) | — | `50000` |
| Communication allowance (₦) | — | `30000` |
| Other allowances (₦) | — | `0` |
| Pension deduction (₦) | — | `102000` |
| Other deductions (₦) | — | `0` |

The drawer calculates and shows **Gross Pay** = basic + all allowances. All monetary fields accept plain naira amounts (e.g. `850000` or `850000.50`).

A **Duplicate** action copies a structure to use as a starting point for a similar grade.

---

## 12. Payroll — Payroll Runs

**Navigation:** HR → Payroll → Payroll Runs tab

### Generate a payroll run

Click **+ Generate Payroll**.

| Field | Required | Example | Notes |
|---|---|---|---|
| Payroll name | — | `March 2025 Payroll` | Defaults to `{Month} {Year} Payroll` if left blank |
| Payroll period — Month | ✅ | `March` | Dropdown of all 12 months |
| Payroll period — Year | ✅ | `2025` | Dropdown of current year ± 2 years |
| Payroll type | Read-only | `Monthly` | — |
| Department | — | `All Departments` | Restrict the run to one department or leave empty for all |

On generation: toast shows `{Run ID} generated for {N} employee(s)`. Employees without a salary structure are skipped and the count is shown in the toast.

### Payroll run statuses

| Status | Meaning |
|---|---|
| Pending Approval | Generated, waiting for manager sign-off |
| Paid | Approved and marked as paid |
| Rejected | Sent back for correction |

### Approve a run

Open the run → click **Approve**. A confirmation modal shows the total gross, total deductions, and net pay. On approval, status changes to Paid and payslips are generated for every included employee.

### Reject a run

Open the run → click **Reject**. A reason is required. Status changes to Rejected; the run can be regenerated.

---

## 13. Payroll — Payslips

**Navigation:** HR → Payroll → Payslips tab

Payslips are generated automatically when a payroll run is approved. Each payslip shows:

- Employee name and ID
- Pay period
- Basic salary, all allowances, gross pay
- Pension, tax (PAYE), and other deductions
- Net pay
- Payment reference

The **Download** button on each row saves the payslip as a PDF (`payslip-{ID}.pdf`).

Employees with limited access can view their own payslips under **My Payslips** (a separate sub-tab visible to all employees).

---

## 14. Training & Certifications

**Navigation:** HR → Training

### Stat cards
Scheduled · Ongoing · Completed · Cancelled

### Create a training programme

Click **+ Create Training**.

| Field | Required | Example | Notes |
|---|---|---|---|
| Training title | ✅ | `Offshore Safety Induction` | — |
| Training type | ✅ | `Safety` | Loaded from system configuration |
| Trainer / Provider | — | `Bureau Veritas` | Free text |
| Start date | ✅ | `2025-05-10` | — |
| Start time | — | `09:00` | Time input |
| Duration | — | `3 days` | Free text |
| Location | — | `Lagos Training Centre` | — |
| Max participants | — | `20` | Number |
| Description | — | `Mandatory for all offshore staff` | Textarea |
| Participants | — | Multi-employee picker | Search and select multiple employees |

### Training statuses and transitions

```
Scheduled → Ongoing → Completed
         ↘ Cancelled (from Scheduled or Ongoing)
```

Actions from the three-dot menu: **Edit**, **Mark Ongoing**, **Mark Completed**, **Cancel Training** (requires a reason).

### View a training record

Clicking the eye opens a detail drawer with two tabs:
- **Overview** — All fields as entered
- **Participants** — Table of enrolled employees with their completion status and certificate download links (once certificates are attached)

### Add certifications to employees directly

From an employee's profile → Certifications tab → **+ Add Certification** (covered in Section 4).

---

## 15. Grievances & Discipline

**Navigation:** HR → Grievances & Discipline

### Case types available

Late Attendance · Absenteeism · Misconduct · Harassment · Payroll · Safety Violation · Insubordination · Other

### Raise a case

Click **+ Raise Case**.

| Field | Required | Example | Notes |
|---|---|---|---|
| Category | ✅ | `Disciplinary` | Disciplinary / Grievance |
| Case type | ✅ | `Misconduct` | Dropdown of case types listed above |
| Severity | ✅ | `High` | Low / Medium / High |
| Employee | ✅ | `Chukwuemeka Eze` | Employee picker |
| Subject | ✅ | `Unauthorised access to restricted area` | Short title |
| Incident date | ✅ | `2025-03-14` | Date picker |
| Description | ✅ | `Employee was found in the server room…` | Multi-line textarea |
| Attachments | — | Supporting documents | File upload |

### Case statuses and transitions

```
Open → Under Review → Resolved → Closed
```

Actions: **Start Review** · **Resolve** (requires resolution notes) · **Close** · **Add Note** (adds a timestamped comment to the case history).

### View a case drawer

Shows full case details, the case timeline (all status changes with dates and who made the change), all notes, and uploaded attachments (each with a download button).

---

## 16. HR Documents

**Navigation:** HR → Documents

A central repository for HR-wide documents (policies, templates, circulars) that are not attached to a specific employee. Uploaded documents can be tagged by category. Each document shows file name, category, uploaded by, upload date, and a download button. Requires `hr.document.view` permission to access.

---

## 17. HR Tasks

**Navigation:** HR → Tasks

A task board scoped to the HR module. Each task can be tagged as related to one of:

- Employee Onboarding
- Employee Records
- Attendance
- Staff Induction

Tasks appear here and also link to their related onboarding checklist items (which is what drives the % progress on onboarding cases).

**Create a task** by clicking **+ Task**. A drawer opens with:

| Field | Example |
|---|---|
| Title | `Complete COREN registration for new hire` |
| Related to | `Employee Onboarding` |
| Assigned to | `Janet Okoro` |
| Due date | `2025-04-15` |
| Priority | `High` |
| Notes | Additional context |

Marking a task **Done** here updates the linked onboarding checklist automatically.

---

## 18. HR Reports

**Navigation:** HR → Reports

Provides pre-built reports across all HR functions:

| Report | What it shows |
|---|---|
| Headcount by Department | Staff count per department, broken down by status |
| New Hires | Employees hired within a selected date range |
| Turnover | Deactivated employees and deactivation reasons over a period |
| Probation Report | Employees on probation and their probation end dates |
| Leave Summary | Total days taken per leave type per employee |
| Payroll Summary | Total gross, deductions, and net pay by department and period |
| Training Completion | Training programmes and participant completion rates |

Each report can be exported to CSV.

---

## 19. End-to-End Lifecycle Walkthrough

This walkthrough demonstrates the full journey of a hire from the first job posting to their first payslip.

### Step 1 — Post the job

HR → Recruitment → Job Postings → **+ Create Job Opening**

Fill: Position = `Pipeline Engineer`, Department = `Operations`, Hiring Supervisor = `Emeka Nwosu`, Location = `Port Harcourt Office`, Salary Range = `₦700,000 – ₦900,000 / month`, Employment Type = `Full-time`, Vacancies = `1`.

**Result:** `JP-0025` created with status Open.

---

### Step 2 — Add and advance the candidate

HR → Recruitment → Candidates → **+ Add Candidate**

Fill: Applied Position = `JP-0025 - Pipeline Engineer`, Full Name = `Zainab Musa`, Email = `zainab.m@email.com`, Phone = `+2348031234567`, Experience = `7 years`, Location = `Port Harcourt`.

**Result:** `CND-0048` created with stage Applied.

Now advance through the pipeline by clicking the three-dot menu on each row:
1. Move to Screening
2. Move to Assessment
3. Move to Interview
4. Send Offer
5. Mark as Hired

**After step 5:** The system automatically opens an onboarding case for Zainab.

---

### Step 3 — Complete onboarding

HR → Onboarding → find `CND-0048` / `Zainab Musa`

Open the drawer → Onboarding Checklist tab: tasks show pending.

Go to HR → Tasks → mark all onboarding tasks for Zainab as Done.

Return to HR → Onboarding → Zainab's drawer now shows 100% progress.

Upload her offer letter and ID copy via the Documents Registry tab.

Click **Mark Completed** (advance status to Completed).

---

### Step 4 — Convert to employee

The drawer now shows the **Convert to Employee** button.

Fill the conversion form: Hire Date = today, Base Salary = `800000`, Contract Type = `Permanent`, Grade = `Grade 8`, Reporting Manager = `Emeka Nwosu`.

**Result:** `EMP-0053 Zainab Musa` is created with status Probation.

---

### Step 5 — Confirm probation (after probation period)

HR → Employees → find Zainab → three-dot menu → **Confirm Probation**

Modal: `Zainab Musa will move from probation to active and the confirmation date is recorded.`

Click Confirm Employee. Status changes to Active.

---

### Step 6 — Run payroll

HR → Payroll → Payroll Runs → **+ Generate Payroll**

Month = `April`, Year = `2025`. Click Generate.

Toast: `PAY-RUN-002 generated for 48 employee(s)`.

Open the run → review totals → click **Approve**.

**Result:** Payslips are generated for all 48 employees including Zainab. She can now download `payslip-{ID}.pdf` from My Payslips.

---

## 20. Form Field Reference — All Fields & Examples

The table below consolidates every distinct form field used across the HR module with concrete example values and validation notes.

| Module | Form | Field name | Type | Example value | Required | Validation / notes |
|---|---|---|---|---|---|---|
| Employees | Register / Edit | Full legal name | Text | `Angela Amara Davids` | ✅ | Cannot be empty |
| Employees | Register | Email address | Email | `angela@pgsl.ng` | ✅ | Valid email format; locked on edit |
| Employees | Register / Edit | Phone number | Text | `+2348012345678` | ✅ | Cannot be empty |
| Employees | Register / Edit | Assigned position | Text | `Senior Mechanical Engineer` | ✅ | Cannot be empty |
| Employees | Register / Edit | Department | Dropdown | `Engineering` | ✅ | From active departments |
| Employees | Register / Edit | Employment type | Dropdown | `Full-time` | — | Full-time / Part-time |
| Employees | Register / Edit | Contract type | Dropdown | `Permanent` | ✅ | Permanent / Contract / Temporary |
| Employees | Register / Edit | Grade | Dropdown | `Grade 7` | — | Requires payroll permission to change |
| Employees | Register / Edit | Reporting manager | Employee picker | `James Okafor` | — | Search active employees by name |
| Employees | Register / Edit | Date joined | Date | `2024-03-01` | ✅ | Cannot be empty |
| Employees | Register / Edit | Probation end date | Date | `2024-09-01` | — | ≥ Date joined |
| Employees | Register / Edit | Contract end date | Date | `2025-02-28` | Conditional | ≥ Date joined; only for non-permanent |
| Employees | Register / Edit | Base salary (₦) | Number | `850000` | — | Plain naira; requires payroll permission |
| Employees | Register / Edit | General notes | Textarea | `Strong technical background` | — | Sensitive field, restricted access |
| Employees | Register / Edit | Date of birth | Date | `1990-07-15` | — | Cannot be future date |
| Employees | Register / Edit | Country / Nationality | Dropdown | `Nigeria` | — | Resets State on change |
| Employees | Register / Edit | State | Dropdown / Text | `Lagos` | — | Dropdown if country has states |
| Employees | Register / Edit | Address | Text | `12 Ozumba Mbadiwe, V/I` | — | — |
| Employees | Register / Edit | Next of kin — Name | Text | `David Davids` | Conditional | All 3 kin fields must be filled together |
| Employees | Register / Edit | Next of kin — Relationship | Text | `Husband` | Conditional | — |
| Employees | Register / Edit | Next of kin — Phone | Text | `+2348098765432` | Conditional | — |
| Employees | Add Certification | Certificate name | Text | `NEBOSH IGC` | ✅ | Cannot be empty |
| Employees | Add Certification | Issued date | Date | `2023-04-10` | ✅ | Cannot be future |
| Employees | Add Certification | Expires date | Date | `2026-04-09` | — | Must be after issue date |
| Employees | Add Certification | Certificate file | File | `nebosh-cert.pdf` | ✅ | PDF, PNG, or JPG |
| Recruitment | Job opening | Position | Text | `Structural Engineer` | ✅ | Cannot be empty |
| Recruitment | Job opening | Department | Dropdown | `Engineering` | ✅ | Searchable |
| Recruitment | Job opening | Hiring supervisor | Employee picker | `James Okafor` | ✅ | Active employees only |
| Recruitment | Job opening | Employment type | Dropdown | `Full-time` | ✅ | Full-time / Part-time / Contract / Internship |
| Recruitment | Job opening | Location | Dropdown | `Lagos Office` | ✅ | Searchable |
| Recruitment | Job opening | Salary range | Text | `₦350k – ₦500k / month` | ✅ | Free text |
| Recruitment | Job opening | Closing date | Date | `2025-06-30` | — | — |
| Recruitment | Job opening | Vacancies | Number | `2` | ✅ | Whole number ≥ 1 |
| Recruitment | Job opening | Job description | Textarea | `You will be responsible for…` | — | 5-row textarea |
| Recruitment | Job opening | Mandatory requirements | Textarea | `Min 5 years experience…` | — | 5-row textarea |
| Recruitment | Add candidate | Applied position | Dropdown | `JP-0012 - Structural Engineer` | ✅ | Open postings only |
| Recruitment | Add candidate | Full name | Text | `Chukwuemeka Eze` | ✅ | Cannot be empty |
| Recruitment | Add candidate | Email | Email | `emeka.eze@email.com` | ✅ | Valid email |
| Recruitment | Add candidate | Phone number | Text | `+2348023456789` | ✅ | Cannot be empty |
| Recruitment | Add candidate | Location | Text | `Abuja, Nigeria` | — | — |
| Recruitment | Add candidate | Experience | Text | `6 years` | — | — |
| Recruitment | Add candidate | Recruiter | Employee picker | `Janet Okoro` | — | Active employees |
| Recruitment | Add candidate | Professional summary | Textarea | `Experienced structural engineer…` | — | 4-row textarea |
| Onboarding | Convert to employee | Position | Text | `Structural Engineer` | — | Pre-filled from posting |
| Onboarding | Convert to employee | Contract type | Dropdown | `Permanent` | ✅ | Permanent / Contract / Temporary |
| Onboarding | Convert to employee | Employment type | Dropdown | `Full-time` | ✅ | — |
| Onboarding | Convert to employee | Grade | Dropdown | `Grade 6` | — | From salary structures |
| Onboarding | Convert to employee | Reporting manager | Employee picker | `James Okafor` | — | Active employees |
| Onboarding | Convert to employee | Hire date | Date | `2025-03-01` | ✅ | Defaults to today |
| Onboarding | Convert to employee | Base salary (₦) | Number | `600000` | ✅ | Plain naira; e.g. `600000` |
| Leave | Apply for leave | Employee | Employee picker | `Fatima Yusuf` | ✅ | — |
| Leave | Apply for leave | Leave type | Dropdown | `Annual Leave` | ✅ | Loaded from system |
| Leave | Apply for leave | Start date | Date | `2025-04-07` | ✅ | — |
| Leave | Apply for leave | End date | Date | `2025-04-11` | ✅ | ≥ Start date |
| Leave | Apply for leave | Reason | Textarea | `Family vacation` | — | — |
| Leave | Decline | Reason for declining | Textarea | `Insufficient staffing` | ✅ | Cannot be empty |
| Leave | Filter | Status | Dropdown | `Pending` | — | — |
| Leave | Filter | Leave type | Dropdown | `Annual Leave` | — | — |
| Leave | Filter | Leave falls on or after | Date | `2025-04-01` | — | — |
| Leave | Filter | Leave starts on or before | Date | `2025-04-30` | — | ≥ From date |
| Attendance | Log attendance | Employee | Employee picker | `Michael Adeyemi` | ✅ | — |
| Attendance | Log attendance | Date | Date | `2025-03-20` | ✅ | — |
| Attendance | Log attendance | Clock in time | Time | `08:02` | ✅ | — |
| Attendance | Log attendance | Clock out time | Time | `17:15` | — | — |
| Attendance | Log attendance | Notes | Text | `Remote day` | — | — |
| Deployment | Create deployment | Employee | Employee picker | `Michael Adeyemi` | ✅ | Pre-filled if from profile |
| Deployment | Create deployment | Site / Location | Dropdown | `Bonny Island Platform` | ✅ | Searchable |
| Deployment | Create deployment | Project | Dropdown | `Egina Deep Water` | — | Searchable |
| Deployment | Create deployment | Deployment type | Dropdown | `Rotation` | ✅ | Full-Time / Rotation / Temporary |
| Deployment | Create deployment | Start date | Date | `2025-01-15` | ✅ | — |
| Deployment | Create deployment | Rotation out / End date | Date | `2025-02-15` | Conditional | Required for Rotation |
| Deployment | Create deployment | Notes | Textarea | `28-day rotation, medically cleared` | — | — |
| Payroll | Salary structure | Job title | Text | `Senior Mechanical Engineer` | ✅ | — |
| Payroll | Salary structure | Level / Grade | Text | `Grade 7` | ✅ | — |
| Payroll | Salary structure | Basic salary (₦) | Number | `850000` | ✅ | Plain naira |
| Payroll | Salary structure | Housing allowance (₦) | Number | `200000` | — | Plain naira |
| Payroll | Salary structure | Transport allowance (₦) | Number | `100000` | — | Plain naira |
| Payroll | Salary structure | Utility allowance (₦) | Number | `50000` | — | Plain naira |
| Payroll | Salary structure | Communication allowance (₦) | Number | `30000` | — | Plain naira |
| Payroll | Salary structure | Other allowances (₦) | Number | `0` | — | Plain naira |
| Payroll | Salary structure | Pension deduction (₦) | Number | `102000` | — | Plain naira |
| Payroll | Salary structure | Other deductions (₦) | Number | `0` | — | Plain naira |
| Payroll | Generate run | Payroll name | Text | `March 2025 Payroll` | — | Defaults to `{Month} {Year} Payroll` |
| Payroll | Generate run | Payroll period — Month | Dropdown | `March` | ✅ | — |
| Payroll | Generate run | Payroll period — Year | Dropdown | `2025` | ✅ | Current year ± 2 |
| Payroll | Generate run | Department | Dropdown | `All Departments` | — | Restrict by department |
| Training | Create training | Training title | Text | `Offshore Safety Induction` | ✅ | — |
| Training | Create training | Training type | Dropdown | `Safety` | ✅ | From system config |
| Training | Create training | Trainer / Provider | Text | `Bureau Veritas` | — | — |
| Training | Create training | Start date | Date | `2025-05-10` | ✅ | — |
| Training | Create training | Start time | Time | `09:00` | — | — |
| Training | Create training | Duration | Text | `3 days` | — | Free text |
| Training | Create training | Location | Text | `Lagos Training Centre` | — | — |
| Training | Create training | Max participants | Number | `20` | — | — |
| Training | Create training | Description | Textarea | `Mandatory for all offshore staff` | — | — |
| Training | Create training | Participants | Multi-employee picker | `Michael Adeyemi, Zainab Musa` | — | Search and select multiple |
| Grievances | Raise case | Category | Dropdown | `Disciplinary` | ✅ | Disciplinary / Grievance |
| Grievances | Raise case | Case type | Dropdown | `Misconduct` | ✅ | 8 types available |
| Grievances | Raise case | Severity | Dropdown | `High` | ✅ | Low / Medium / High |
| Grievances | Raise case | Employee | Employee picker | `Chukwuemeka Eze` | ✅ | — |
| Grievances | Raise case | Subject | Text | `Unauthorised access` | ✅ | Short title |
| Grievances | Raise case | Incident date | Date | `2025-03-14` | ✅ | — |
| Grievances | Raise case | Description | Textarea | `Employee was found in…` | ✅ | Full account of the incident |
| Grievances | Raise case | Attachments | File upload | `incident-report.pdf` | — | Supports multiple files |
| Tasks | Create task | Title | Text | `Complete COREN registration` | ✅ | — |
| Tasks | Create task | Related to | Dropdown | `Employee Onboarding` | — | 4 categories |
| Tasks | Create task | Assigned to | Employee picker | `Janet Okoro` | — | — |
| Tasks | Create task | Due date | Date | `2025-04-15` | — | — |
| Tasks | Create task | Priority | Dropdown | `High` | — | Low / Medium / High |

---

*End of HR Module Demo Script*
