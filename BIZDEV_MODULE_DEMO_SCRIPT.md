# Business Development Module — Complete Demo Script

> **Purpose:** A presenter's walkthrough of every section in the Business Development module, with exact form field names, validation rules, example values, stage pipelines, and what each action produces. Use this to demo the system to a client, train a BD officer, or write user documentation.

---

## Table of Contents

1. [Module Overview](#1-module-overview)
2. [CRM — Clients](#2-crm--clients)
3. [CRM — Interactions](#3-crm--interactions)
4. [CRM — Opportunities](#4-crm--opportunities)
5. [Tender Pipeline](#5-tender-pipeline)
6. [RFQs](#6-rfqs)
7. [BD Documents](#7-bd-documents)
8. [BD Tasks](#8-bd-tasks)
9. [BD Reports](#9-bd-reports)
10. [End-to-End Pipeline Walkthrough](#10-end-to-end-pipeline-walkthrough)
11. [Form Field Reference — All Fields & Examples](#11-form-field-reference--all-fields--examples)

---

## 1. Module Overview

The Business Development module tracks the entire commercial pipeline — from the first contact with a potential client through to a submitted tender, awarded contract, and resulting project. It is organised into four functional areas:

| Area | Navigation path | What it manages |
|---|---|---|
| CRM — Client Pipeline | BD → Client Pipeline | Clients, logged interactions, and weighted opportunities |
| Tender Pipeline | BD → Tenders | Tenders from identification through award |
| RFQs | BD → RFQs | Request-for-quotation tracking from receipt to submission |
| Supporting | BD → Documents / Tasks / Reports | Reference documents, operational tasks, and analytics |

The module is **permission-driven**. The tabs and actions a user sees depend on the roles assigned to their account. During this demo we assume a full BD Administrator account.

---

## 2. CRM — Clients

**Navigation:** BD → Client Pipeline → Clients tab

The Clients tab is the master register of all companies the organisation has a commercial relationship with or is pursuing.

### Stat cards

| Card | Meaning |
|---|---|
| Total Clients | All registered clients |
| New Clients | Added this year, with % change vs last year |
| Active Clients | Currently engaged |
| Dormant Clients | No recent interaction activity |

### Client table columns

| Column | Example |
|---|---|
| Client Name | Crane Global |
| Sector | Oil & Gas |
| Primary Contact | Jane Doe |
| Email | janedoe@crane.com |
| Last Interaction | 14 Mar 2025 |
| Active Tenders | 3 |
| Active Projects | 1 |
| Relationship | Warm |

**Relationship values:** Hot · Warm · Strategic · Cold

### Add a client

Click **+ Add New Client**. A side drawer opens.

| Field | Required | Example | Notes |
|---|---|---|---|
| Client name | ✅ | `Crane Global` | Cannot be empty |
| Sector | ✅ | `Oil & Gas` | Free text, e.g. Oil & Gas, Marine |
| Primary contact | ✅ | `Jane Doe` | The main person at the client company |
| Email | ✅ | `janedoe@crane.com` | Must match valid email format |
| Phone number | ✅ | `+2348012345678` | Cannot be empty |
| Company address | — | `15 Adeola Odeku St, V/I, Lagos` | Optional |
| BD officer | ✅ | `Emeka Nwosu` | Searchable dropdown of active BD officers |
| Relationship | — | `Warm` | Hot / Warm / Strategic / Cold. Defaults to Warm. |
| Relationship history | — | `First engagement via NNPC referral 2023` | Optional free-text background |

**On save:** Toast reads `Client logged successfully`. The row appears in the table.

### Row actions (three-dot menu)

| Action | When visible | What it does |
|---|---|---|
| Edit Client | Status = Active | Opens the edit drawer pre-filled |
| Archive Client | Status = Active | Prompts for a reason → client moves to archived list |
| Restore Client | Status = Archived | Restores the client to active without a prompt |

### Client detail drawer

Clicking the eye icon or a client name opens a full detail drawer with four tabs:

#### Profile tab
Displays all client fields in a structured grid: company name, sector, primary contact, email, phone, address, active tenders, active projects, last interaction date, BD officer, and relationship history.

#### Tenders tab
Lists all tenders linked to this client: tender name, stage badge, estimated value, assigned BD officer.

#### Interactions tab
Chronological log of every recorded interaction with this client: type badge (Meeting, Call, etc.), summary, date, BD officer.

#### Notes tab
Free-form notes added by any BD team member. The **+ Add Note** button is available to users with update permission.

---

## 3. CRM — Interactions

**Navigation:** BD → Client Pipeline → Interactions tab (or BD → CRM Contacts)

Every meeting, call, email, site visit, or presentation with a client is logged here. This builds the engagement history used to track relationship health.

### Stat cards

| Card | Meaning |
|---|---|
| Total Interactions | All recorded engagements |
| This Month | Volume for the current calendar month |
| Pending Follow-ups | Interactions flagged for follow-up not yet completed |
| Meetings Completed | Total meetings logged |

### Interaction table columns

| Column | Example |
|---|---|
| Date | 14 Mar 2025 |
| Client Name / Primary Contact | Crane Global / Jane Doe |
| Type | Meeting |
| Summary | Discussed FPSO maintenance scope and PGSL capability |
| BD Officer | Emeka Nwosu |
| Follow-up | Yes (amber) / No (blue) |
| Follow-up Date | 21 Mar 2025 |

### Log an interaction

Click **+ Log Interaction**.

| Field | Required | Example | Notes |
|---|---|---|---|
| Client | ✅ | `Crane Global` | Searchable dropdown. Locked when editing or logging a follow-up. |
| Date | ✅ | `2025-03-14` | Defaults to today |
| Primary contact | ✅ | `Jane Doe` | Pre-filled from client record if available |
| Email | ✅ | `janedoe@crane.com` | Pre-filled from client record. Not shown when logging a follow-up. |
| Type | — | `Meeting` | Meeting / Call / Email / Site Visit / Presentation. Defaults to Meeting. |
| BD officer | ✅ | `Emeka Nwosu` | Searchable dropdown. Not shown when logging a follow-up. |
| Follow-up | — | `Yes` | Yes / No. Defaults to No. |
| Follow-up date | Conditional | `2025-03-21` | Required when Follow-up = Yes |
| Summary | ✅ | `Discussed FPSO maintenance scope and PGSL capability presentation` | Cannot be empty. 3-row textarea. |

**On save:** Toast reads `Interaction logged successfully`.

### Add a follow-up

From the row three-dot menu or the interaction view drawer → **Add Follow-up**. This opens a **Follow-up** form pre-filled with the client, primary contact, and BD officer from the original interaction. Additional fields:

| Field | Required | Example |
|---|---|---|
| Follow-up date | ✅ | `2025-03-21` |
| Purpose | — | `Share proposal draft` |
| Summary | ✅ | `Presented revised scope, client confirmed interest` |

The follow-up is linked to the original interaction. The view drawer shows the full thread of the original summary and each follow-up chronologically.

### Interaction view drawer (tabs)

- **Details** — All fields plus the full summary and any follow-up history
- **Documents** — Attached files (upload and remove, requires permission)
- **Activity Log** — System-generated changelog showing who made each change and when

### Filter drawer fields

| Field | Example |
|---|---|
| Type | Meeting |
| Follow-up | Follow-up required |
| BD officer | Emeka Nwosu |
| Client | Crane Global |
| From date | 2025-03-01 |
| To date | 2025-03-31 |

---

## 4. CRM — Opportunities

**Navigation:** BD → Client Pipeline → Opportunities tab (or BD → Proposals)

An opportunity represents a specific potential contract with a client that the BD team is actively pursuing.

### Stat cards

| Card | Meaning |
|---|---|
| Total Opportunities | All logged opportunities |
| Pipeline Value | Sum of estimated values for open opportunities |
| Submitted | Active bids currently with the client |
| Won Opportunities (YTD) | Total value of won opportunities this year |

### Opportunity pipeline stages (in order)

```
Lead → Contacted → Meeting Held → Proposal Discussed → Qualified → Converted to Tender
                                                                  ↓
                                                               Lost (from any open stage)
```

Opportunities move forward one stage at a time. Once Qualified, the team can create a Tender from the opportunity. If lost, the opportunity is closed with a mandatory reason.

### Two views: List and Board (Kanban)

The toolbar includes a toggle between **List view** (table) and **Board view** (Kanban). The board shows each stage as a column with opportunity cards. Each card shows the title, client, estimated value, weighted value, BD officer, and expected close date. Cards with overdue close dates show a red "X days overdue" label.

### Add an opportunity

Click **+ Opportunity**.

| Field | Required | Example | Notes |
|---|---|---|---|
| Opportunity title | ✅ | `Egina FPSO Maintenance Contract 2025` | Cannot be empty |
| Client | ✅ | `Crane Global` | Searchable dropdown. Pre-filled if opened from the Clients tab. |
| Sector | Read-only | `Oil & Gas` | Pulled automatically from the selected client |
| Opportunity type | ✅ | `Maintenance` | Maintenance / Engineering Services / Consultancy / Equipment Supply / Material Supply / Construction / Inspection & Testing / Technical Services / Other |
| Estimated value (₦) | ✅ | `250000000` | Plain naira amount |
| Weighted value (₦) | Read-only | `125000000` | Calculated automatically: Estimated × Probability |
| Probability (%) | ✅ | `50` | Integer 0–100 |
| Stage | ✅ | `Lead` | Defaults to Lead for new entries |
| BD officer | ✅ | `Emeka Nwosu` | Searchable dropdown |
| Expected close date | ✅ | `2025-09-30` | Cannot be empty |
| Priority | — | `High` | Low / Medium / High / Hot. Defaults to Medium. |
| Description | — | `Annual maintenance scope for Egina platform…` | Optional 3-row textarea |

**On save:** Toast reads `Opportunity added successfully`.

### Advance an opportunity

Each stage has a named advance action accessible from the row three-dot menu or the view drawer:

| Current stage | Advance action label |
|---|---|
| Lead | Mark as Contacted |
| Contacted | Mark as Meeting Held |
| Meeting Held | Mark as Proposal Discussed |
| Proposal Discussed | Mark as Qualified |
| Qualified | Create Tender (opens tender form) |

**Moving backward** is also possible from the Kanban board using the left-arrow button on each card.

### Mark as Lost

Available from any open stage. Opens a reason modal (required). The opportunity is closed with the reason recorded. The reason appears in the detail drawer and is included in reports.

### Create Tender from Opportunity

When an opportunity reaches Qualified, clicking **Create Tender** in the view drawer footer opens the full tender form pre-populated with the client, estimated value, BD officer, and description from the opportunity. The created tender links back to the originating opportunity.

### Opportunity view drawer (tabs)

- **Details** — Full field grid including linked tender and interaction count once converted
- **Documents** — Uploaded files (upload/remove)
- **Activity Log** — Full changelog

---

## 5. Tender Pipeline

**Navigation:** BD → Tenders (or BD → Tender Pipeline)

A tender is a formal competitive bid submission. Each tender moves through a defined lifecycle from receipt of the tender document through to award or rejection.

### Stat cards

| Card | Meaning |
|---|---|
| Total Tenders | All tracked tenders |
| Active Tenders | In-progress bids |
| Submitted Tenders | Bids sent to clients |
| Win Rate | Awarded tenders ÷ submitted tenders (%) |

### Tender pipeline stages (in order)

```
Received → Review → In Preparation → Submitted → Evaluation → Negotiation → Awarded / Not Awarded
```

After award or rejection, a tender can be **Archived**. Awarded tenders can be **Converted to a Project**.

### Tender table columns

| Column | Example |
|---|---|
| Tender No | TND-0014 |
| Tender Name | Egina FPSO Annual Maintenance 2025 |
| Client | Crane Global |
| Stage | In Preparation |
| Value (₦) | ₦250M |
| Deadline | 30 Jun 2025 |
| Priority | High |
| Assigned | Emeka Nwosu |

### Add a tender

Click **+ Add Tender**.

| Field | Required | Example | Notes |
|---|---|---|---|
| Tender name | ✅ | `Egina FPSO Annual Maintenance 2025` | Cannot be empty |
| Client | ✅ | `Crane Global` | Searchable dropdown |
| Estimated value (₦) | ✅ | `250000000` | Plain naira amount |
| Stage | ✅ | `Received` | Defaults to Received |
| Received date | — | `2025-04-01` | Date picker |
| Submission deadline | — | `2025-06-30` | Date picker; must be ≥ Received date |
| BD officer | ✅ | `Emeka Nwosu` | Searchable dropdown |
| Priority | ✅ | `High` | Low / Medium / High / Hot |
| Client tender reference | — | `TOTAL/FPSO/2026/014` | Optional client reference number |
| Description | — | `Annual maintenance of topside equipment…` | Optional 3-row textarea |
| Attach documents | — | `tender-brief.pdf` | Staged file upload; multiple files allowed |

**On save:** Toast reads `Tender created successfully`. Generated ID e.g. `TND-0014`.

### Row actions (three-dot menu)

| Action | When visible | What it does |
|---|---|---|
| Edit Tender | Status not Archived, not decided | Opens pre-filled edit drawer |
| Mark as Awarded | Stage = Negotiation | Prompts confirmation → stage changes to Awarded, record locks |
| Mark as Not Awarded | Stage = Negotiation | Prompts confirmation → stage changes to Not Awarded, record locks |
| Convert to Project | Stage = Awarded, no project yet | Opens the Convert to Project form |
| Archive Tender | Stage = Awarded or Not Awarded | Moves out of active list; still searchable with Archive filter |

### Convert Tender to Project

When a tender is Awarded, the **Convert to Project** button appears in the view drawer. This opens a dedicated form:

| Field | Required | Example | Notes |
|---|---|---|---|
| Project name | ✅ | `Egina FPSO Maintenance 2025` | Pre-filled from tender name |
| Project type | ✅ | `Maintenance` | EPCIC / Maintenance |
| Contract type | ✅ | `Lump Sum` | Lump Sum / EPCIC / Unit Rate / Cost Plus |
| Start date | ✅ | `2025-08-01` | — |
| Planned completion | ✅ | `2026-07-31` | Must be ≥ Start date |
| Location | — | `Egina Platform, OML 130` | Optional |
| Description | — | `Scope includes topside mechanical…` | Optional |

**On conversion:** A project record is created in the Technical module. The tender shows a link to the project; the project shows a link back to the tender.

### Tender view drawer (tabs)

- **Overview** — Full detail grid including client, value, deadlines, related opportunity link, and project link (if converted)
- **Document** — Uploaded files (upload and remove while tender is active)
- **Activity Log** — Full chronological changelog of every status change, edit, and document upload
- **Notes** — Free-form notes from BD team members

---

## 6. RFQs

**Navigation:** BD → RFQs

An RFQ (Request for Quotation) is a client's request for pricing on goods, materials, equipment, or services. It is tracked separately from tenders because the process and timelines differ.

### Stat cards

| Card | Meaning |
|---|---|
| Total RFQs | All RFQs logged |
| Pending Response | Awaiting pricing submission from PGSL |
| Submitted Quotes | Quotes already sent to clients |
| Awarded RFQs | Converted into a purchase order or contract |

### RFQ pipeline stages (in order)

```
Received → In Progress → Submitted → Awarded / Lost
```

### RFQ table columns

| Column | Example |
|---|---|
| RFQ ID / Client Ref | RFQ-0022 / CRANE/MAT/2025/011 |
| Client | Crane Global |
| RFQ Title | Supply of Subsea Umbilicals |
| Submission Date | 15 Apr 2025 |
| Assigned Officer | Emeka Nwosu |
| Priority | High |
| Value (₦) | ₦45M |
| Stage | In Progress |

### Log an RFQ

Click **+ Log RFQ**.

| Field | Required | Example | Notes |
|---|---|---|---|
| RFQ title | ✅ | `Supply of Subsea Umbilicals` | Cannot be empty |
| RFQ ID | Read-only | `Assigned on save` | Auto-generated |
| Client | ✅ | `Crane Global` | Searchable dropdown |
| Client RFQ reference | ✅ | `CRANE/MAT/2025/011` | The client's own reference number |
| Client requesting officer | ✅ | `Jane Doe` | The person at the client who sent the RFQ |
| Linked opportunity | — | `OPP-0018 Egina FPSO Maintenance` | Optional; searchable from open opportunities for this client |
| Linked tender | — | `TND-0014 Egina FPSO Annual Maintenance` | Optional; searchable from tenders for this client |
| Estimated value | ✅ | `45000000` | Plain naira amount |
| Currency | ✅ | `NGN` | NGN / USD / EUR / GBP. Defaults to NGN. |
| RFQ type | ✅ | `Materials` | Goods / Materials / Equipment / Services / Works / Other |
| Assigned officer | ✅ | `Emeka Nwosu` | Searchable dropdown |
| Issue date | — | `2025-03-20` | Date picker |
| Deadline | — | `2025-04-15` | Date picker; must be ≥ Issue date |
| Current stage | ✅ | `Received` | Defaults to Received |
| Priority | ✅ | `High` | Low / Medium / High / Hot |
| RFQ description | — | `Client requires 200m of subsea umbilicals…` | Optional 3-row textarea |
| Attach documents | — | `rfq-spec.pdf` | Staged file upload |

**On save:** Toast reads `RFQ logged successfully`. Generated ID e.g. `RFQ-0022`.

### Row actions (three-dot menu)

The menu items adjust based on the current stage and the user's permissions:

| Action | When visible | What it does |
|---|---|---|
| Edit RFQ | Stage ≠ Submitted, not archived | Opens pre-filled edit drawer |
| Mark In Progress | Stage = Received | Advances to In Progress |
| Mark as Submitted | Stage = In Progress | Advances to Submitted |
| Mark as Awarded | Stage = Submitted | Prompts confirmation → stage = Awarded, record locks |
| Mark as Lost | Any open stage | Prompts confirmation → stage = Lost, record locks |
| Archive | Stage = Awarded or Lost | Moves to archived; still searchable with Archive filter |

### RFQ view drawer

Opens with a full detail grid. The drawer toolbar shows the same action buttons as the row menu. Documents can be uploaded and removed while the RFQ is active.

### Filter drawer fields

| Field | Example |
|---|---|
| Stage | In Progress |
| Priority | High |
| RFQ type | Materials |
| Assigned officer | Emeka Nwosu |
| Client | Crane Global |
| Archive | Active RFQs (default) / Archived RFQs only |

---

## 7. BD Documents

**Navigation:** BD → Documents

A versioned library of reusable business development reference materials. All documents here are module-wide (not attached to a specific tender or opportunity).

### Document categories

Corporate Profile · Capability Statement · Marketing Material · Proposal · SOP · Guideline · Template · Checklist · Tender Document · Contract · Report · Other

### Upload a document

Click **Upload BD Document**. A drawer opens:

| Field | Required | Example |
|---|---|---|
| Document title | ✅ | `Proposal Writing Guide 2025` |
| Category | ✅ | `Guideline` |
| File | ✅ | `proposal-writing-guide.pdf` |
| Description | — | `Standard methodology for proposal preparation` |

Each uploaded document shows: title, category, uploaded-by name, upload date, file type, and a **Download** button. Users with the appropriate permission can also **Delete** a document.

---

## 8. BD Tasks

**Navigation:** BD → Tasks

Operational tasks scoped to the Business Development module. Each task is tracked from creation to completion.

### Create a task

Click **+ Create Task**. A drawer opens:

| Field | Required | Example | Notes |
|---|---|---|---|
| Task title | ✅ | `Follow up on TOTAL tender submission` | — |
| Related to | — | `Tender, TND-0014` | Free text, e.g. Tender, Client, Opportunity |
| Assigned to | — | `Emeka Nwosu` | Employee picker |
| Due date | ✅ | `2025-04-20` | Required in BD tasks |
| Status | — | `In Progress` | Todo / In Progress / Done |
| Description | — | `Send reminder email and check evaluation timeline` | Detailed instructions |

### Task list view

Tasks are displayed in a table with columns: Task Title, Related To, Assigned To, Due Date, Status. Overdue tasks are highlighted. The **Mark Done** action is available from each row.

---

## 9. BD Reports

**Navigation:** BD → Reports

A live analytics dashboard showing the health of the BD pipeline across all areas. The page loads automatically and can be exported to CSV or XLSX.

### Top stat tiles

| Tile | What it shows |
|---|---|
| Total Pipeline Value | Sum of estimated values across all open opportunities, with % change vs last year |
| Opportunity Conversion | % of opportunities that convert to tenders, with change vs last year in percentage points |
| RFQ Proposal Success | % of submitted RFQs that are awarded, with year-on-year change |
| Team Tasks Resolved | Tasks completed vs total, plus overdue count |

### Monthly Revenue Won chart

A side-by-side bar chart showing the last 6 months. For each month:
- **Red bars** — Value of tenders awarded that month
- **Blue bars** — New pipeline value added that month

### Commercial Conversion Pipeline Funnel

A horizontal bar funnel showing how many opportunities survive each stage from Lead through to Converted to Tender. Each bar is labelled with the stage name and its percentage of the total intake.

**Stages shown:** Lead Intake · Contacted · Meeting Held · Proposal Discussed · Qualified · Converted to Tender · Lost

### Tender Outcome Analysis

Shows:
- Overall bids won vs total tracked
- Awaiting decision count
- A bar chart breakdown of tenders by stage with count and total estimated value per stage
- Win rate and not-awarded rate

### RFQ Performance

Shows:
- Total submitted RFQs
- RFQ value year-to-date
- Status distribution: breakdown of RFQ count and value across all stages (Received, In Progress, Submitted, Awarded, Lost)

### Export

Click **Export** → choose **CSV** or **XLSX**. The export covers the full underlying data for all charts and tiles. Toast confirms: `Business development report exported as CSV`.

---

## 10. End-to-End Pipeline Walkthrough

This walkthrough demonstrates the full journey from registering a new client through to converting an awarded tender into a project.

### Step 1 — Register the client

BD → Client Pipeline → Clients → **+ Add New Client**

Fill: Client Name = `Petrolex Energy`, Sector = `Oil & Gas`, Primary Contact = `Chidi Obi`, Email = `chidi.obi@petrolex.ng`, Phone = `+2348031234567`, BD Officer = `Emeka Nwosu`, Relationship = `Warm`.

**Result:** `Petrolex Energy` appears in the Clients table.

---

### Step 2 — Log the first interaction

BD → Client Pipeline → Interactions → **+ Log Interaction**

Fill: Client = `Petrolex Energy`, Date = today, Primary Contact = `Chidi Obi`, Email = `chidi.obi@petrolex.ng`, Type = `Meeting`, BD Officer = `Emeka Nwosu`, Follow-up = `Yes`, Follow-up Date = one week from today, Summary = `Initial meeting to present PGSL capabilities and discuss upcoming maintenance scope for OML 55`.

**Result:** Interaction logged. The Clients table shows Last Interaction = today.

---

### Step 3 — Create the opportunity

BD → Client Pipeline → Opportunities → **+ Opportunity**

Fill: Title = `OML 55 Platform Maintenance Contract`, Client = `Petrolex Energy`, Opportunity Type = `Maintenance`, Estimated Value = `180000000`, Probability = `30`, Stage = `Lead`, BD Officer = `Emeka Nwosu`, Expected Close Date = `2025-12-31`, Priority = `High`.

**Result:** `OPP-0027` appears in the Opportunities table at Lead stage. Weighted value = ₦54,000,000.

---

### Step 4 — Advance through the pipeline

Using the three-dot menu, advance the opportunity stage by stage:

1. **Mark as Contacted** → stage = Contacted
2. **Mark as Meeting Held** → stage = Meeting Held
3. **Mark as Proposal Discussed** → stage = Proposal Discussed
4. **Mark as Qualified** → stage = Qualified

At each step, update the probability:
- Contacted → 40%
- Meeting Held → 55%
- Proposal Discussed → 70%
- Qualified → 85%

Weighted value at Qualified = ₦153,000,000.

---

### Step 5 — Convert to tender

Open the opportunity view drawer → click **Create Tender**.

The tender form opens pre-filled with: Tender Name = `OML 55 Platform Maintenance Contract`, Client = `Petrolex Energy`, Value = ₦180,000,000, BD Officer = `Emeka Nwosu`.

Add: Stage = `Received`, Submission Deadline = `2025-10-15`, Priority = `High`, Client Tender Reference = `PETROLEX/MAINT/2025/009`.

Upload the tender brief document.

**Result:** `TND-0021` created. The opportunity shows "Converted to Tender". The tender opens in stage Received.

---

### Step 6 — Advance the tender

From the tender row three-dot menu, advance stage by stage:

1. **Review** — team reviews documents internally
2. **In Preparation** — pricing and technical teams build the submission
3. **Submitted** — bid sent to Petrolex Energy
4. **Evaluation** — client is evaluating
5. **Negotiation** — final negotiations

At Negotiation stage the **Mark as Awarded** action becomes available.

---

### Step 7 — Award and convert to project

Three-dot menu → **Mark as Awarded**.

Confirmation modal: `This records that the client awarded the tender and locks it from further edits.` → Confirm.

**Result:** Stage changes to Awarded. Tender is locked for edits.

Now click **Convert to Project** in the view drawer:

Fill: Project Name = `OML 55 Platform Maintenance Contract`, Project Type = `Maintenance`, Contract Type = `Lump Sum`, Start Date = `2026-01-15`, Planned Completion = `2026-12-31`.

**Result:** A project is created in the Technical module. The tender detail drawer shows a link to the project. The pipeline is complete.

---

### Step 8 — Log a follow-up RFQ from the same client

During the tender process, Petrolex also sends an RFQ for materials.

BD → RFQs → **+ Log RFQ**

Fill: RFQ Title = `Supply of Corrosion Inhibitors`, Client = `Petrolex Energy`, Client RFQ Reference = `PETROLEX/MAT/2025/023`, Client Requesting Officer = `Chidi Obi`, Linked Tender = `TND-0021 OML 55 Platform Maintenance Contract`, Estimated Value = `12000000`, Currency = `NGN`, RFQ Type = `Materials`, Assigned Officer = `Emeka Nwosu`, Deadline = `2025-09-01`, Priority = `Medium`.

**Result:** `RFQ-0031` created. Advance through Received → In Progress → Submitted → Awarded as pricing is completed.

---

## 11. Form Field Reference — All Fields & Examples

The table below consolidates every distinct form field used across the Business Development module with concrete example values and validation notes.

| Module | Form | Field name | Type | Example value | Required | Validation / notes |
|---|---|---|---|---|---|---|
| Clients | Add / Edit | Client name | Text | `Crane Global` | ✅ | Cannot be empty |
| Clients | Add / Edit | Sector | Text | `Oil & Gas` | ✅ | Cannot be empty |
| Clients | Add / Edit | Primary contact | Text | `Jane Doe` | ✅ | Cannot be empty |
| Clients | Add / Edit | Email | Email | `janedoe@crane.com` | ✅ | Valid email format |
| Clients | Add / Edit | Phone number | Text | `+2348012345678` | ✅ | Cannot be empty |
| Clients | Add / Edit | Company address | Text | `15 Adeola Odeku St, V/I` | — | Optional |
| Clients | Add / Edit | BD officer | Dropdown | `Emeka Nwosu` | ✅ | Searchable, active officers |
| Clients | Add / Edit | Relationship | Dropdown | `Warm` | — | Hot / Warm / Strategic / Cold |
| Clients | Add / Edit | Relationship history | Textarea | `First engagement via NNPC referral` | — | Optional background |
| Clients | Archive | Reason for archiving | Textarea | `No commercial activity for 24 months` | ✅ | Cannot be empty |
| Interactions | Log / Edit | Client | Dropdown | `Crane Global` | ✅ | Locked on edit & follow-up |
| Interactions | Log / Edit | Date | Date | `2025-03-14` | ✅ | Defaults to today |
| Interactions | Log / Edit | Primary contact | Text | `Jane Doe` | ✅ | Pre-filled from client |
| Interactions | Log / Edit | Email | Email | `janedoe@crane.com` | ✅ | Not shown on follow-up |
| Interactions | Log / Edit | Type | Dropdown | `Meeting` | — | Meeting / Call / Email / Site Visit / Presentation |
| Interactions | Log / Edit | BD officer | Dropdown | `Emeka Nwosu` | ✅ | Not shown on follow-up |
| Interactions | Log / Edit | Follow-up | Dropdown | `Yes` | — | Yes / No. Defaults to No. |
| Interactions | Log / Edit | Follow-up date | Date | `2025-03-21` | Conditional | Required when Follow-up = Yes |
| Interactions | Log / Edit | Summary | Textarea | `Discussed FPSO scope and PGSL capability` | ✅ | Cannot be empty |
| Interactions | Follow-up | Follow-up date | Date | `2025-03-21` | ✅ | — |
| Interactions | Follow-up | Purpose | Text | `Share proposal draft` | — | Optional |
| Interactions | Follow-up | Summary | Textarea | `Presented revised scope` | ✅ | Cannot be empty |
| Opportunities | Add / Edit | Opportunity title | Text | `Egina FPSO Maintenance Contract 2025` | ✅ | Cannot be empty |
| Opportunities | Add / Edit | Client | Dropdown | `Crane Global` | ✅ | Searchable |
| Opportunities | Add / Edit | Opportunity type | Dropdown | `Maintenance` | ✅ | 9 types available |
| Opportunities | Add / Edit | Estimated value (₦) | Number | `250000000` | ✅ | Plain naira amount |
| Opportunities | Add / Edit | Probability (%) | Number | `50` | ✅ | Integer 0–100 |
| Opportunities | Add / Edit | Stage | Dropdown | `Lead` | ✅ | Defaults to Lead |
| Opportunities | Add / Edit | BD officer | Dropdown | `Emeka Nwosu` | ✅ | Searchable |
| Opportunities | Add / Edit | Expected close date | Date | `2025-09-30` | ✅ | Cannot be empty |
| Opportunities | Add / Edit | Priority | Dropdown | `High` | — | Low / Medium / High / Hot |
| Opportunities | Add / Edit | Description | Textarea | `Annual maintenance of Egina platform…` | — | Optional |
| Opportunities | Mark as Lost | Reason for loss | Textarea | `Client selected a competitor` | ✅ | Cannot be empty |
| Tenders | Add / Edit | Tender name | Text | `Egina FPSO Annual Maintenance 2025` | ✅ | Cannot be empty |
| Tenders | Add / Edit | Client | Dropdown | `Crane Global` | ✅ | Searchable |
| Tenders | Add / Edit | Estimated value (₦) | Number | `250000000` | ✅ | Plain naira amount |
| Tenders | Add / Edit | Stage | Dropdown | `Received` | ✅ | Defaults to Received |
| Tenders | Add / Edit | Received date | Date | `2025-04-01` | — | — |
| Tenders | Add / Edit | Submission deadline | Date | `2025-06-30` | — | ≥ Received date |
| Tenders | Add / Edit | BD officer | Dropdown | `Emeka Nwosu` | ✅ | Searchable |
| Tenders | Add / Edit | Priority | Dropdown | `High` | ✅ | Low / Medium / High / Hot |
| Tenders | Add / Edit | Client tender reference | Text | `TOTAL/FPSO/2026/014` | — | Optional |
| Tenders | Add / Edit | Description | Textarea | `Annual maintenance of topside equipment…` | — | Optional |
| Tenders | Add / Edit | Attach documents | File | `tender-brief.pdf` | — | Staged upload, multiple files |
| Tenders | Convert to Project | Project name | Text | `Egina FPSO Maintenance 2025` | ✅ | Pre-filled from tender name |
| Tenders | Convert to Project | Project type | Dropdown | `Maintenance` | ✅ | EPCIC / Maintenance |
| Tenders | Convert to Project | Contract type | Dropdown | `Lump Sum` | ✅ | Lump Sum / EPCIC / Unit Rate / Cost Plus |
| Tenders | Convert to Project | Start date | Date | `2025-08-01` | ✅ | — |
| Tenders | Convert to Project | Planned completion | Date | `2026-07-31` | ✅ | ≥ Start date |
| Tenders | Convert to Project | Location | Text | `Egina Platform, OML 130` | — | Optional |
| Tenders | Convert to Project | Description | Textarea | `Scope includes topside mechanical…` | — | Optional |
| RFQs | Log / Edit | RFQ title | Text | `Supply of Subsea Umbilicals` | ✅ | Cannot be empty |
| RFQs | Log / Edit | Client | Dropdown | `Crane Global` | ✅ | Searchable |
| RFQs | Log / Edit | Client RFQ reference | Text | `CRANE/MAT/2025/011` | ✅ | Cannot be empty |
| RFQs | Log / Edit | Client requesting officer | Text | `Jane Doe` | ✅ | Cannot be empty |
| RFQs | Log / Edit | Linked opportunity | Dropdown | `OPP-0018 Egina FPSO Maintenance` | — | Filtered to this client's opportunities |
| RFQs | Log / Edit | Linked tender | Dropdown | `TND-0014 Egina FPSO Annual Maintenance` | — | Filtered to this client's tenders |
| RFQs | Log / Edit | Estimated value | Number | `45000000` | ✅ | Plain naira amount |
| RFQs | Log / Edit | Currency | Dropdown | `NGN` | ✅ | NGN / USD / EUR / GBP |
| RFQs | Log / Edit | RFQ type | Dropdown | `Materials` | ✅ | Goods / Materials / Equipment / Services / Works / Other |
| RFQs | Log / Edit | Assigned officer | Dropdown | `Emeka Nwosu` | ✅ | Searchable |
| RFQs | Log / Edit | Issue date | Date | `2025-03-20` | — | — |
| RFQs | Log / Edit | Deadline | Date | `2025-04-15` | — | ≥ Issue date |
| RFQs | Log / Edit | Current stage | Dropdown | `Received` | ✅ | Defaults to Received |
| RFQs | Log / Edit | Priority | Dropdown | `High` | ✅ | Low / Medium / High / Hot |
| RFQs | Log / Edit | RFQ description | Textarea | `Client requires 200m of subsea umbilicals…` | — | Optional |
| RFQs | Log / Edit | Attach documents | File | `rfq-spec.pdf` | — | Staged upload |
| Documents | Upload | Document title | Text | `Proposal Writing Guide 2025` | ✅ | — |
| Documents | Upload | Category | Dropdown | `Guideline` | ✅ | 12 categories available |
| Documents | Upload | File | File | `proposal-writing-guide.pdf` | ✅ | — |
| Documents | Upload | Description | Textarea | `Standard methodology for proposals` | — | Optional |
| Tasks | Create | Task title | Text | `Follow up on TOTAL tender submission` | ✅ | Cannot be empty |
| Tasks | Create | Related to | Text | `Tender, TND-0014` | — | Free text |
| Tasks | Create | Assigned to | Employee picker | `Emeka Nwosu` | — | Active employees |
| Tasks | Create | Due date | Date | `2025-04-20` | ✅ | Required in BD tasks |
| Tasks | Create | Status | Dropdown | `In Progress` | — | Todo / In Progress / Done |
| Tasks | Create | Description | Textarea | `Send reminder email and check evaluation timeline` | — | Optional |

---

*End of Business Development Module Demo Script*
