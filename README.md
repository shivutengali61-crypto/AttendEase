# AttendEase – Smart Student Attendance Management System

## 1. Project Title
**AttendEase – Smart Student Attendance Management System**

---

## 2. Project Description
AttendEase is a responsive, university-grade Student Attendance Management web application inspired by modern academic LMS attendance reporting portals. Built with persistent browser Local Storage and zero mandatory backend dependencies, AttendEase enables university students to manage enrolled courses, maintain daily lecture/lab attendance logs, automatically compute attendance percentages, calculate exact recovery classes required for the 75% eligibility threshold, visualize monthly participation trends, browse an interactive attendance calendar, and export filtered reports to CSV.

The repository includes both a **standalone zero-build web package (`index.html`, `style.css`, `script.js`)** that runs immediately by double-clicking `index.html` in any browser, and a **modular Next.js + TypeScript web dashboard** for hosted deployment.

---

## 3. Project Objectives
- Provide students with an intuitive, structured dashboard to track overall and subject-wise attendance in real time.
- Eliminate manual percentage calculations and prevent unexpected attendance shortages below the 75% university eligibility mandate.
- Support complete Create, Read, Update, and Delete (CRUD) workflows for both subjects and attendance records with strict input validation and duplicate-entry protection.
- Offer multi-period analytical reports (Daily, Weekly, Monthly, Subject-Wise) with date-range filtering, search, sorting, and one-click CSV export.
- Persist all student profile preferences, theme settings, subjects, and attendance logs across browser refreshes using Local Storage.

---

## 4. Technologies Used
- **HTML5**: Semantic document layout (`<aside>`, `<header>`, `<main>`, `<nav>`, `<section>`, accessible ARIA dialogs and tables).
- **CSS3 / Tailwind CSS**: Responsive desktop, tablet, and mobile layouts with Light and Dark theme variables, tabular numeric alignment (`tabular-nums`), and smooth transitions.
- **JavaScript (ES6+) & TypeScript**: Modular calculation engine, form validation, duplicate prevention, CSV generation, and state management.
- **Browser Local Storage API**: Client-side persistent storage (`attendease_data_v1`) with automatic hydration, reset demo data, and clear data controls.
- **Lucide / Inline SVG Icons**: Clean vector iconography with zero external icon CDN lock-in.

---

## 5. Features

### Module 1: Dashboard
- Live dynamic KPI summary: Total Subjects, Classes Conducted, Classes Attended, Classes Missed, and Overall Attendance Percentage.
- Automatic **Low Attendance Warnings** banner highlighting subjects below 75% along with the exact consecutive classes needed to recover.
- Subject-wise attendance progress bars with semantic status indicators (`Good`, `Satisfactory`, `Low Attendance Warning`).
- Monthly Attendance Overview chart comparing Present vs. Absent sessions across months.
- Recent Attendance Records table with quick navigation.

### Module 2: Subject Management (Full CRUD)
- Create new subjects with Subject Name, Subject Code (unique validation), Faculty/Teacher Name, Semester, and Total Planned Classes.
- Read all subjects with search and semester filters, plus a detailed Subject Inspector modal showing session history.
- Update existing subject details with instant reflection across all modules.
- Delete subjects safely with a confirmation dialog that reports and cleans up linked attendance records.

### Module 3: Attendance Management (Full CRUD)
- Log attendance with Subject selection (auto-populates faculty name), Date, Class/Topic Description, Status (`Present` / `Absent`), Teacher Name, and optional Remarks.
- Duplicate protection preventing multiple entries for the same subject on the same date.
- Searchable, filterable attendance ledger (by subject, status, topic, teacher, or remarks).
- View full session details, edit any field (date, status, topic, teacher, remarks), or delete records with confirmation.

### Module 4: Attendance Calculator
- Automatic overall and subject-wise calculation of Present, Absent, Conducted classes, and Attendance Percentage.
- Eligibility classification:
  - **85% and above**: Good
  - **75% to 84.9%**: Satisfactory
  - **Below 75%**: Low Attendance Warning
- Exact calculation of **minimum consecutive future classes required to reach 75%**, plus safe skip margin when already eligible.
- Interactive **What-If Attendance Simulator** to preview the impact of attending or missing upcoming classes.

### Module 5: Attendance Reports
- Segmented report views: **Daily**, **Weekly**, **Monthly**, and **Subject-Wise**.
- Present and Absent summary cards dynamically updated by filters.
- Date-range filtering (`From` / `To`), subject filter, live text search, and multi-column sorting.
- One-click **Export CSV** downloading properly escaped tabular records.

### Module 6: Calendar
- Interactive monthly calendar interface with Previous, Today, and Next month controls.
- Distinct visual counts (`P` for Present, `A` for Absent) on every date with logged sessions.
- Selected-date inspector panel displaying all classes attended or missed on that day with a quick-add action.

### Module 7: Settings
- Editable Student Profile (Student Name, University Name, Course & Branch, Semester, Academic Year).
- Instant Light / Dark theme switcher persisted to Local Storage.
- **Reset Demo Data** and **Clear Demo & Attendance Data** options protected by confirmation dialogs.

---

## 6. CRUD Implementation

| Entity | Create | Read | Update | Delete |
| :--- | :--- | :--- | :--- | :--- |
| **Subjects** | Validated modal form checking required fields, class range (1–300), and unique subject codes. | Searchable table + Subject Details modal with attendance history. | Edit modal pre-populated with existing subject data; immediately updates linked views. | Confirmation dialog displaying linked record count; safely removes subject and orphaned records. |
| **Attendance Records** | Validated modal form enforcing unique `(subjectId, date)` pairs and required fields. | Filterable table by subject, status, and keyword + Session Detail modal. | Edit modal allowing date, status, topic, teacher, and remarks changes with duplicate check. | Confirmation dialog; deletes entry and immediately recalculates all dashboard/report metrics. |

---

## 7. Attendance Calculation Formula

### Attendance Percentage
$$\text{Attendance Percentage} = \left(\frac{\text{Present Classes}}{\text{Total Conducted Classes}}\right) \times 100$$

### Minimum Additional Consecutive Classes to Reach 75%
Assuming all future classes are attended ($x$ consecutive Present sessions), we solve:

$$\frac{\text{Present} + x}{\text{Conducted} + x} \ge 0.75$$

$$\text{Present} + x \ge 0.75 \cdot \text{Conducted} + 0.75x \implies 0.25x \ge 0.75 \cdot \text{Conducted} - \text{Present}$$

$$x = \max\left(0,\; 3 \times \text{Conducted} - 4 \times \text{Present}\right)$$

### Attendance Status Thresholds
- **Good**: $\ge 85\%$
- **Satisfactory**: $75\% \text{ to } 84.9\%$
- **Low Attendance Warning**: $< 75\%$

---

## 8. Project Folder Structure

```text
attendease/
├── index.html                  # Standalone browser-openable HTML5 entry point
├── style.css                   # Standalone Light/Dark responsive dashboard stylesheet
├── script.js                   # Standalone ES6 JS engine (all 7 modules + Local Storage)
├── README.md                   # Complete project documentation
├── app/
│   ├── globals.css             # Tailwind v4 theme configuration & dark variant
│   ├── layout.tsx              # Root layout & typography setup
│   └── page.tsx                # Dashboard home entry point
├── components/
│   ├── AttendEaseApp.tsx       # Main shell, sidebar navigation, Local Storage sync
│   ├── DashboardView.tsx       # Module 1: KPIs, warnings, progress, monthly chart
│   ├── SubjectsView.tsx        # Module 2: Subject CRUD & details modal
│   ├── AttendanceView.tsx      # Module 3: Attendance CRUD & duplicate prevention
│   ├── CalculatorView.tsx      # Module 4: 75% calculator & What-If simulator
│   ├── ReportsView.tsx         # Module 5: Daily/Weekly/Monthly/Subject reports + CSV
│   ├── CalendarView.tsx        # Module 6: Interactive monthly attendance calendar
│   ├── SettingsView.tsx        # Module 7: Student profile, theme toggle, data controls
│   └── ui-helpers.tsx          # Accessible modals, confirm dialogs, status indicators
└── lib/
    ├── attendance.ts           # Pure calculation, validation, report, & CSV functions
    ├── attendance.test.ts      # Node.js unit test suite for core math & validation
    └── storage.ts              # Safe Local Storage read/write helpers
```

---

## 9. Installation Instructions

### Option A: Standalone HTML / CSS / JS (Zero Dependencies)
1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/attendease.git
   cd attendease
   ```
2. No `npm install` or build step is required.

### Option B: Next.js Development Environment
1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

---

## 10. Execution Instructions

### Option A: Open Directly in Browser
- Double-click `index.html` in your file explorer, or open it via any local static server (e.g., VS Code Live Server):
  ```bash
  open index.html   # macOS
  start index.html  # Windows
  ```
- Demo data for **Shivakumar (REVA University – B.Tech CSE AI & ML, Second Year)** loads automatically on first visit and persists in browser Local Storage.

### Option B: Run Next.js App & Unit Tests
```bash
# Run attendance logic unit tests
npx tsx --test lib/attendance.test.ts

# Start development server at http://localhost:3000
npm run dev
```

---

## 11. Screenshots Section

> Replace the placeholder paths below with captured PNGs from your local run when publishing to GitHub.

| View | Description | Preview |
| :--- | :--- | :--- |
| **Dashboard Overview** | KPI summary cards, low-attendance warnings, subject progress bars, monthly overview chart, and recent sessions. | `docs/screenshots/dashboard.png` |
| **Subject Management** | Enrolled subjects ledger with search, semester filter, Add/Edit modal, and safe delete confirmation. | `docs/screenshots/subjects.png` |
| **Attendance Records** | Filterable attendance log with Present/Absent status, duplicate protection, and inline actions. | `docs/screenshots/attendance.png` |
| **Attendance Calculator** | Subject-wise 75% recovery table and interactive What-If attendance projection simulator. | `docs/screenshots/calculator.png` |
| **Reports & Calendar** | Daily/Weekly/Monthly/Subject-wise summaries with CSV export and monthly interactive calendar. | `docs/screenshots/reports-calendar.png` |

---

## 12. Author Information
- **Name**: Shivakumar
- **Institution**: REVA University
- **Program**: B.Tech Computer Science Engineering (AI & ML) – Second Year
- **Project**: AttendEase – Smart Student Attendance Management System

---

## 13. License
This project is licensed under the **MIT License**. You are free to use, modify, and distribute this project for academic and personal portfolio purposes with attribution.

## Git Workflow Demo
Updated using Google Antigravity.
