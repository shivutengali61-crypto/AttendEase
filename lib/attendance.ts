export type AttendanceStatus = 'Present' | 'Absent';

export type AttendanceTier =
  | 'Good'
  | 'Satisfactory'
  | 'Low Attendance Warning'
  | 'No Classes';

export type ThemeMode = 'light' | 'dark';

export interface StudentProfile {
  name: string;
  university: string;
  course: string;
  semester: string;
  academicYear: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  faculty: string;
  semester: string;
  plannedClasses: number;
  createdAt: string;
}

export interface AttendanceRecord {
  id: string;
  subjectId: string;
  date: string; // YYYY-MM-DD
  topic: string;
  status: AttendanceStatus;
  teacher: string;
  remarks: string;
  createdAt: string;
}

export interface AttendEaseState {
  profile: StudentProfile;
  subjects: Subject[];
  records: AttendanceRecord[];
  theme: ThemeMode;
}

export interface AttendanceMetrics {
  present: number;
  absent: number;
  conducted: number;
  percentage: number;
  tier: AttendanceTier;
  classesNeededFor75: number;
  safeSkipMargin: number;
}

export interface SubjectSummary extends AttendanceMetrics {
  subject: Subject;
}

export interface MonthlyOverviewItem {
  monthKey: string; // YYYY-MM
  label: string; // e.g. "Oct 2026"
  present: number;
  absent: number;
  conducted: number;
  percentage: number;
}

export interface PeriodReportRow {
  key: string;
  label: string;
  present: number;
  absent: number;
  conducted: number;
  percentage: number;
  tier: AttendanceTier;
}

export const STORAGE_KEY = 'attendease_data_v1';

export const DEFAULT_PROFILE: StudentProfile = {
  name: 'Shivakumar',
  university: 'REVA University',
  course: 'B.Tech Computer Science Engineering (AI & ML)',
  semester: 'Semester 3',
  academicYear: '2026–2027 (Second Year)',
};

export function createDemoData(): AttendEaseState {
  const subjects: Subject[] = [
    {
      id: 'sub-ds',
      name: 'Data Structures',
      code: 'B23CI0301',
      faculty: 'Dr. Ananya Kulkarni',
      semester: 'Semester 3',
      plannedClasses: 42,
      createdAt: '2026-09-01T09:00:00.000Z',
    },
    {
      id: 'sub-dm',
      name: 'Discrete Mathematics',
      code: 'B23CI0302',
      faculty: 'Prof. Rajeshwar Rao',
      semester: 'Semester 3',
      plannedClasses: 40,
      createdAt: '2026-09-01T09:05:00.000Z',
    },
    {
      id: 'sub-ai',
      name: 'Artificial Intelligence',
      code: 'B23CI0303',
      faculty: 'Dr. Meenakshi Nair',
      semester: 'Semester 3',
      plannedClasses: 44,
      createdAt: '2026-09-01T09:10:00.000Z',
    },
    {
      id: 'sub-dbms',
      name: 'Database Management Systems',
      code: 'B23CI0304',
      faculty: 'Prof. Vikram Deshmukh',
      semester: 'Semester 3',
      plannedClasses: 40,
      createdAt: '2026-09-01T09:15:00.000Z',
    },
    {
      id: 'sub-cn',
      name: 'Computer Networks',
      code: 'B23CI0305',
      faculty: 'Dr. Suresh Hegde',
      semester: 'Semester 3',
      plannedClasses: 38,
      createdAt: '2026-09-01T09:20:00.000Z',
    },
  ];

  const records: AttendanceRecord[] = [
    // Data Structures: 9 Present, 1 Absent (90.0% - Good)
    { id: 'rec-01', subjectId: 'sub-ds', date: '2026-09-08', topic: 'Asymptotic Complexity & Recurrences', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: 'Solved Master Theorem practice problems', createdAt: '2026-09-08T10:00:00.000Z' },
    { id: 'rec-02', subjectId: 'sub-ds', date: '2026-09-15', topic: 'Singly & Doubly Linked Lists', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: 'Lab implementation completed', createdAt: '2026-09-15T10:00:00.000Z' },
    { id: 'rec-03', subjectId: 'sub-ds', date: '2026-09-24', topic: 'Stacks, Queues & Expression Evaluation', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: 'Infix to postfix conversion demo', createdAt: '2026-09-24T10:00:00.000Z' },
    { id: 'rec-04', subjectId: 'sub-ds', date: '2026-10-06', topic: 'Binary Search Trees & Traversals', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: '', createdAt: '2026-10-06T10:00:00.000Z' },
    { id: 'rec-05', subjectId: 'sub-ds', date: '2026-10-14', topic: 'AVL Tree Rotations', status: 'Absent', teacher: 'Dr. Ananya Kulkarni', remarks: 'Missed due to inter-college hackathon', createdAt: '2026-10-14T10:00:00.000Z' },
    { id: 'rec-06', subjectId: 'sub-ds', date: '2026-10-22', topic: 'Priority Queues & Binary Heaps', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: 'Reviewed heapify complexity', createdAt: '2026-10-22T10:00:00.000Z' },
    { id: 'rec-07', subjectId: 'sub-ds', date: '2026-11-05', topic: 'Hash Tables & Collision Resolution', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: '', createdAt: '2026-11-05T10:00:00.000Z' },
    { id: 'rec-08', subjectId: 'sub-ds', date: '2026-11-17', topic: 'Graph Representations: BFS & DFS', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: 'Quiz 2 conducted in class', createdAt: '2026-11-17T10:00:00.000Z' },
    { id: 'rec-09', subjectId: 'sub-ds', date: '2026-11-26', topic: 'Shortest Path Algorithms (Dijkstra)', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: '', createdAt: '2026-11-26T10:00:00.000Z' },
    { id: 'rec-10', subjectId: 'sub-ds', date: '2026-12-02', topic: 'Minimum Spanning Trees: Prim & Kruskal', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: 'Revision sheet distributed', createdAt: '2026-12-02T10:00:00.000Z' },

    // Discrete Mathematics: 7 Present, 2 Absent (77.8% - Satisfactory)
    { id: 'rec-11', subjectId: 'sub-dm', date: '2026-09-10', topic: 'Propositional Logic & Equivalences', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: '', createdAt: '2026-09-10T11:00:00.000Z' },
    { id: 'rec-12', subjectId: 'sub-dm', date: '2026-09-18', topic: 'Predicates, Quantifiers & Proofs', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: 'Submitted Assignment 1', createdAt: '2026-09-18T11:00:00.000Z' },
    { id: 'rec-13', subjectId: 'sub-dm', date: '2026-10-01', topic: 'Set Theory, Relations & Hasse Diagrams', status: 'Absent', teacher: 'Prof. Rajeshwar Rao', remarks: 'Medical leave', createdAt: '2026-10-01T11:00:00.000Z' },
    { id: 'rec-14', subjectId: 'sub-dm', date: '2026-10-12', topic: 'Pigeonhole Principle & Permutations', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: '', createdAt: '2026-10-12T11:00:00.000Z' },
    { id: 'rec-15', subjectId: 'sub-dm', date: '2026-10-27', topic: 'Recurrence Relations & Generating Functions', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: 'Tutorial solved on board', createdAt: '2026-10-27T11:00:00.000Z' },
    { id: 'rec-16', subjectId: 'sub-dm', date: '2026-11-06', topic: 'Graph Isomorphism & Planar Graphs', status: 'Absent', teacher: 'Prof. Rajeshwar Rao', remarks: 'Missed morning lecture', createdAt: '2026-11-06T11:00:00.000Z' },
    { id: 'rec-17', subjectId: 'sub-dm', date: '2026-11-18', topic: 'Eulerian & Hamiltonian Paths', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: '', createdAt: '2026-11-18T11:00:00.000Z' },
    { id: 'rec-18', subjectId: 'sub-dm', date: '2026-11-27', topic: 'Group Theory & Cosets', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: 'Internal assessment prep', createdAt: '2026-11-27T11:00:00.000Z' },
    { id: 'rec-19', subjectId: 'sub-dm', date: '2026-12-01', topic: 'Boolean Algebra & Lattices', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: '', createdAt: '2026-12-01T11:00:00.000Z' },

    // Artificial Intelligence: 8 Present, 1 Absent (88.9% - Good)
    { id: 'rec-20', subjectId: 'sub-ai', date: '2026-09-11', topic: 'Intelligent Agents & PEAS Framework', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: 'Case study on autonomous drones', createdAt: '2026-09-11T14:00:00.000Z' },
    { id: 'rec-21', subjectId: 'sub-ai', date: '2026-09-22', topic: 'Uninformed Search: UCS & Iterative Deepening', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: '', createdAt: '2026-09-22T14:00:00.000Z' },
    { id: 'rec-22', subjectId: 'sub-ai', date: '2026-10-05', topic: 'Heuristic Search & A* Admissibility', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: '8-puzzle heuristic lab', createdAt: '2026-10-05T14:00:00.000Z' },
    { id: 'rec-23', subjectId: 'sub-ai', date: '2026-10-16', topic: 'Adversarial Search & Alpha-Beta Pruning', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: '', createdAt: '2026-10-16T14:00:00.000Z' },
    { id: 'rec-24', subjectId: 'sub-ai', date: '2026-10-29', topic: 'Constraint Satisfaction Problems (CSP)', status: 'Absent', teacher: 'Dr. Meenakshi Nair', remarks: 'Reviewed slides from LMS', createdAt: '2026-10-29T14:00:00.000Z' },
    { id: 'rec-25', subjectId: 'sub-ai', date: '2026-11-10', topic: 'First-Order Logic & Resolution', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: '', createdAt: '2026-11-10T14:00:00.000Z' },
    { id: 'rec-26', subjectId: 'sub-ai', date: '2026-11-19', topic: 'Bayesian Networks & Exact Inference', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: 'Mini-project checkpoint passed', createdAt: '2026-11-19T14:00:00.000Z' },
    { id: 'rec-27', subjectId: 'sub-ai', date: '2026-11-28', topic: 'Markov Decision Processes & Value Iteration', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: '', createdAt: '2026-11-28T14:00:00.000Z' },
    { id: 'rec-28', subjectId: 'sub-ai', date: '2026-12-03', topic: 'Reinforcement Learning Fundamentals', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: 'Q-learning walkthrough', createdAt: '2026-12-03T14:00:00.000Z' },

    // Database Management Systems: 6 Present, 3 Absent (66.7% - Low Attendance Warning, needs 3)
    { id: 'rec-29', subjectId: 'sub-dbms', date: '2026-09-09', topic: 'ER Modeling & Extended ER Diagrams', status: 'Present', teacher: 'Prof. Vikram Deshmukh', remarks: '', createdAt: '2026-09-09T12:00:00.000Z' },
    { id: 'rec-30', subjectId: 'sub-dbms', date: '2026-09-21', topic: 'Relational Algebra & Tuple Calculus', status: 'Present', teacher: 'Prof. Vikram Deshmukh', remarks: '', createdAt: '2026-09-21T12:00:00.000Z' },
    { id: 'rec-31', subjectId: 'sub-dbms', date: '2026-10-03', topic: 'SQL Joins, Views & Subqueries', status: 'Absent', teacher: 'Prof. Vikram Deshmukh', remarks: 'Absent — family travel', createdAt: '2026-10-03T12:00:00.000Z' },
    { id: 'rec-32', subjectId: 'sub-dbms', date: '2026-10-15', topic: 'Functional Dependencies & 3NF / BCNF', status: 'Present', teacher: 'Prof. Vikram Deshmukh', remarks: 'Normalization worksheet completed', createdAt: '2026-10-15T12:00:00.000Z' },
    { id: 'rec-33', subjectId: 'sub-dbms', date: '2026-10-28', topic: 'B+ Tree Indexing & Hashing', status: 'Absent', teacher: 'Prof. Vikram Deshmukh', remarks: 'Missed afternoon session', createdAt: '2026-10-28T12:00:00.000Z' },
    { id: 'rec-34', subjectId: 'sub-dbms', date: '2026-11-09', topic: 'Query Optimization & Cost Estimation', status: 'Present', teacher: 'Prof. Vikram Deshmukh', remarks: '', createdAt: '2026-11-09T12:00:00.000Z' },
    { id: 'rec-35', subjectId: 'sub-dbms', date: '2026-11-20', topic: 'ACID Properties & Serializability', status: 'Absent', teacher: 'Prof. Vikram Deshmukh', remarks: 'Sick leave', createdAt: '2026-11-20T12:00:00.000Z' },
    { id: 'rec-36', subjectId: 'sub-dbms', date: '2026-11-30', topic: 'Two-Phase Locking & Deadlock Handling', status: 'Present', teacher: 'Prof. Vikram Deshmukh', remarks: 'Caught up on concurrency notes', createdAt: '2026-11-30T12:00:00.000Z' },
    { id: 'rec-37', subjectId: 'sub-dbms', date: '2026-12-03', topic: 'ARIES Recovery & Write-Ahead Logging', status: 'Present', teacher: 'Prof. Vikram Deshmukh', remarks: '', createdAt: '2026-12-03T12:00:00.000Z' },

    // Computer Networks: 5 Present, 3 Absent (62.5% - Low Attendance Warning, needs 4)
    { id: 'rec-38', subjectId: 'sub-cn', date: '2026-09-14', topic: 'OSI Model & TCP/IP Protocol Suite', status: 'Present', teacher: 'Dr. Suresh Hegde', remarks: '', createdAt: '2026-09-14T15:00:00.000Z' },
    { id: 'rec-39', subjectId: 'sub-cn', date: '2026-09-28', topic: 'Data Link Layer: Framing & CRC', status: 'Absent', teacher: 'Dr. Suresh Hegde', remarks: 'Bus delay', createdAt: '2026-09-28T15:00:00.000Z' },
    { id: 'rec-40', subjectId: 'sub-cn', date: '2026-10-08', topic: 'CSMA/CD, Ethernet & Switching', status: 'Present', teacher: 'Dr. Suresh Hegde', remarks: 'Wireshark packet lab', createdAt: '2026-10-08T15:00:00.000Z' },
    { id: 'rec-41', subjectId: 'sub-cn', date: '2026-10-20', topic: 'IPv4 Addressing, Subnetting & CIDR', status: 'Present', teacher: 'Dr. Suresh Hegde', remarks: 'Subnetting practice set', createdAt: '2026-10-20T15:00:00.000Z' },
    { id: 'rec-42', subjectId: 'sub-cn', date: '2026-11-04', topic: 'Distance Vector & Link State Routing', status: 'Absent', teacher: 'Dr. Suresh Hegde', remarks: 'Club seminar clash', createdAt: '2026-11-04T15:00:00.000Z' },
    { id: 'rec-43', subjectId: 'sub-cn', date: '2026-11-16', topic: 'TCP Congestion Control & Flow Control', status: 'Present', teacher: 'Dr. Suresh Hegde', remarks: '', createdAt: '2026-11-16T15:00:00.000Z' },
    { id: 'rec-44', subjectId: 'sub-cn', date: '2026-11-25', topic: 'DNS, HTTP/2 & TLS Handshake', status: 'Absent', teacher: 'Dr. Suresh Hegde', remarks: 'Medical appointment', createdAt: '2026-11-25T15:00:00.000Z' },
    { id: 'rec-45', subjectId: 'sub-cn', date: '2026-12-02', topic: 'Socket Programming & Application Security', status: 'Present', teacher: 'Dr. Suresh Hegde', remarks: 'TCP echo client lab', createdAt: '2026-12-02T15:00:00.000Z' },
  ];

  return {
    profile: { ...DEFAULT_PROFILE },
    subjects,
    records,
    theme: 'light',
  };
}

export function calculateAttendancePercentage(
  present: number,
  conducted: number
): number {
  if (conducted <= 0) return 0;
  return Number(((present / conducted) * 100).toFixed(1));
}

export function getAttendanceTier(
  present: number,
  conducted: number
): AttendanceTier {
  if (conducted <= 0) return 'No Classes';
  const exactPercentage = (present / conducted) * 100;
  if (exactPercentage >= 85) return 'Good';
  if (exactPercentage >= 75) return 'Satisfactory';
  return 'Low Attendance Warning';
}

/**
 * Exact minimum consecutive future classes required to reach >= 75% attendance.
 * Solves (present + x) / (conducted + x) >= 0.75 => x >= 3 * conducted - 4 * present.
 */
export function calculateClassesNeededFor75(
  present: number,
  conducted: number
): number {
  if (conducted <= 0) return 0;
  const needed = 3 * conducted - 4 * present;
  return needed > 0 ? needed : 0;
}

/**
 * Maximum consecutive future classes that can be missed while staying >= 75%.
 * Solves present / (conducted + y) >= 0.75 => y <= floor((4 * present - 3 * conducted) / 3).
 */
export function calculateSafeSkipMargin(
  present: number,
  conducted: number
): number {
  if (conducted <= 0) return 0;
  const numerator = 4 * present - 3 * conducted;
  if (numerator < 0) return 0;
  return Math.floor(numerator / 3);
}

export function computeMetrics(
  records: AttendanceRecord[]
): AttendanceMetrics {
  const conducted = records.length;
  const present = records.filter((r) => r.status === 'Present').length;
  const absent = conducted - present;
  return {
    present,
    absent,
    conducted,
    percentage: calculateAttendancePercentage(present, conducted),
    tier: getAttendanceTier(present, conducted),
    classesNeededFor75: calculateClassesNeededFor75(present, conducted),
    safeSkipMargin: calculateSafeSkipMargin(present, conducted),
  };
}

export function computeSubjectSummaries(
  subjects: Subject[],
  records: AttendanceRecord[]
): SubjectSummary[] {
  return subjects.map((subject) => {
    const subjectRecords = records.filter((r) => r.subjectId === subject.id);
    return {
      subject,
      ...computeMetrics(subjectRecords),
    };
  });
}

export function hasDuplicateAttendance(
  records: AttendanceRecord[],
  subjectId: string,
  date: string,
  excludeRecordId?: string
): boolean {
  return records.some(
    (r) =>
      r.subjectId === subjectId &&
      r.date === date &&
      r.id !== excludeRecordId
  );
}

export function validateSubjectInput(
  input: {
    name: string;
    code: string;
    faculty: string;
    semester: string;
    plannedClasses: number;
  },
  existingSubjects: Subject[],
  excludeSubjectId?: string
): string | null {
  const name = input.name.trim();
  const code = input.code.trim();
  const faculty = input.faculty.trim();
  const semester = input.semester.trim();

  if (!name) return 'Subject name is required.';
  if (!code) return 'Subject code is required.';
  if (!faculty) return 'Faculty name is required.';
  if (!semester) return 'Semester is required.';
  if (
    !Number.isFinite(input.plannedClasses) ||
    input.plannedClasses < 1 ||
    input.plannedClasses > 300
  ) {
    return 'Total planned classes must be between 1 and 300.';
  }
  const duplicateCode = existingSubjects.some(
    (s) =>
      s.code.trim().toLowerCase() === code.toLowerCase() &&
      s.id !== excludeSubjectId
  );
  if (duplicateCode) {
    return `A subject with code "${code}" already exists.`;
  }
  return null;
}

export function validateAttendanceInput(
  input: {
    subjectId: string;
    date: string;
    topic: string;
    status: AttendanceStatus;
    teacher: string;
  },
  existingRecords: AttendanceRecord[],
  excludeRecordId?: string
): string | null {
  if (!input.subjectId) return 'Please select a subject.';
  if (!input.date || !/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    return 'Please select a valid attendance date.';
  }
  if (!input.topic.trim()) return 'Class topic or description is required.';
  if (input.status !== 'Present' && input.status !== 'Absent') {
    return 'Attendance status must be Present or Absent.';
  }
  if (!input.teacher.trim()) return 'Teacher name is required.';
  if (
    hasDuplicateAttendance(
      existingRecords,
      input.subjectId,
      input.date,
      excludeRecordId
    )
  ) {
    return 'An attendance record already exists for this subject on the selected date.';
  }
  return null;
}

export function computeMonthlyOverview(
  records: AttendanceRecord[]
): MonthlyOverviewItem[] {
  const buckets = new Map<string, { present: number; absent: number }>();

  for (const record of records) {
    const monthKey = record.date.slice(0, 7);
    const current = buckets.get(monthKey) ?? { present: 0, absent: 0 };
    if (record.status === 'Present') {
      current.present += 1;
    } else {
      current.absent += 1;
    }
    buckets.set(monthKey, current);
  }

  return Array.from(buckets.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([monthKey, counts]) => {
      const [year, month] = monthKey.split('-').map(Number);
      const label = new Date(year, month - 1, 1).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      });
      const conducted = counts.present + counts.absent;
      return {
        monthKey,
        label,
        present: counts.present,
        absent: counts.absent,
        conducted,
        percentage: calculateAttendancePercentage(counts.present, conducted),
      };
    });
}

function getIsoWeekStart(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const day = dt.getUTCDay() || 7; // Mon=1 .. Sun=7
  dt.setUTCDate(dt.getUTCDate() - (day - 1));
  return dt.toISOString().slice(0, 10);
}

export function buildPeriodReport(
  records: AttendanceRecord[],
  subjects: Subject[],
  mode: 'daily' | 'weekly' | 'monthly' | 'subject'
): PeriodReportRow[] {
  if (mode === 'subject') {
    return computeSubjectSummaries(subjects, records)
      .filter((s) => s.conducted > 0)
      .map((s) => ({
        key: s.subject.id,
        label: `${s.subject.name} (${s.subject.code})`,
        present: s.present,
        absent: s.absent,
        conducted: s.conducted,
        percentage: s.percentage,
        tier: s.tier,
      }));
  }

  const buckets = new Map<string, { label: string; records: AttendanceRecord[] }>();

  for (const rec of records) {
    let key = rec.date;
    let label = formatReadableDate(rec.date);

    if (mode === 'weekly') {
      const weekStart = getIsoWeekStart(rec.date);
      key = weekStart;
      label = `Week of ${formatReadableDate(weekStart)}`;
    } else if (mode === 'monthly') {
      key = rec.date.slice(0, 7);
      const [y, m] = key.split('-').map(Number);
      label = new Date(y, m - 1, 1).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      });
    }

    const existing = buckets.get(key);
    if (existing) {
      existing.records.push(rec);
    } else {
      buckets.set(key, { label, records: [rec] });
    }
  }

  return Array.from(buckets.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([key, bucket]) => {
      const m = computeMetrics(bucket.records);
      return {
        key,
        label: bucket.label,
        present: m.present,
        absent: m.absent,
        conducted: m.conducted,
        percentage: m.percentage,
        tier: m.tier,
      };
    });
}

export function formatReadableDate(dateStr: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function escapeCsvCell(value: string): string {
  const safe = value.replace(/"/g, '""');
  return /[",\n\r]/.test(safe) ? `"${safe}"` : safe;
}

export function generateAttendanceCsv(
  records: AttendanceRecord[],
  subjects: Subject[]
): string {
  const subjectMap = new Map(subjects.map((s) => [s.id, s]));
  const header = [
    'Date',
    'Subject Code',
    'Subject Name',
    'Topic',
    'Status',
    'Teacher',
    'Remarks',
  ];

  const rows = records.map((rec) => {
    const subj = subjectMap.get(rec.subjectId);
    return [
      rec.date,
      subj?.code ?? 'N/A',
      subj?.name ?? 'Unknown Subject',
      rec.topic,
      rec.status,
      rec.teacher,
      rec.remarks,
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return [header.join(','), ...rows].join('\n');
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}
