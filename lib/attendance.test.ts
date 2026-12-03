import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPeriodReport,
  calculateAttendancePercentage,
  calculateClassesNeededFor75,
  calculateSafeSkipMargin,
  computeMetrics,
  computeMonthlyOverview,
  computeSubjectSummaries,
  createDemoData,
  generateAttendanceCsv,
  getAttendanceTier,
  hasDuplicateAttendance,
  validateAttendanceInput,
  validateSubjectInput,
} from './attendance';

test('attendance percentage calculation handles normal and zero counts', () => {
  assert.equal(calculateAttendancePercentage(0, 0), 0);
  assert.equal(calculateAttendancePercentage(9, 10), 90);
  assert.equal(calculateAttendancePercentage(7, 9), 77.8);
  assert.equal(calculateAttendancePercentage(6, 9), 66.7);
  assert.equal(calculateAttendancePercentage(5, 8), 62.5);
});

test('attendance tier boundaries classify Good, Satisfactory, and Low Attendance Warning accurately', () => {
  assert.equal(getAttendanceTier(0, 0), 'No Classes');
  assert.equal(getAttendanceTier(17, 20), 'Good'); // 85.0%
  assert.equal(getAttendanceTier(84, 100), 'Satisfactory'); // 84.0%
  assert.equal(getAttendanceTier(3, 4), 'Satisfactory'); // 75.0%
  assert.equal(getAttendanceTier(74, 100), 'Low Attendance Warning'); // 74.0%
  assert.equal(getAttendanceTier(6, 9), 'Low Attendance Warning'); // 66.67%
});

test('minimum consecutive classes needed for 75% is exact', () => {
  // 6/9 -> needs 3: (6+3)/(9+3) = 9/12 = 75%
  assert.equal(calculateClassesNeededFor75(6, 9), 3);
  // 5/8 -> needs 4: (5+4)/(8+4) = 9/12 = 75%
  assert.equal(calculateClassesNeededFor75(5, 8), 4);
  // 6/10 -> needs 6: (6+6)/(10+6) = 12/16 = 75%
  assert.equal(calculateClassesNeededFor75(6, 10), 6);
  // Already >= 75% -> needs 0
  assert.equal(calculateClassesNeededFor75(3, 4), 0);
  assert.equal(calculateClassesNeededFor75(9, 10), 0);
  assert.equal(calculateClassesNeededFor75(0, 0), 0);
});

test('safe skip margin calculates how many classes can be missed while staying >= 75%', () => {
  // 9/10 -> can miss 2: 9/12 = 75%, 9/13 = 69.2%
  assert.equal(calculateSafeSkipMargin(9, 10), 2);
  // 7/9 -> can miss 0: 7/10 = 70%
  assert.equal(calculateSafeSkipMargin(7, 9), 0);
  // Below 75% -> 0
  assert.equal(calculateSafeSkipMargin(5, 8), 0);
});

test('demo data produces consistent dynamic overall and subject-wise summaries', () => {
  const demo = createDemoData();
  assert.equal(demo.subjects.length, 5);
  assert.equal(demo.records.length, 45);
  assert.equal(demo.profile.name, 'Shivakumar');
  assert.equal(demo.profile.university, 'REVA University');

  const overall = computeMetrics(demo.records);
  assert.equal(overall.conducted, 45);
  assert.equal(overall.present, 35);
  assert.equal(overall.absent, 10);
  assert.equal(overall.percentage, 77.8);
  assert.equal(overall.tier, 'Satisfactory');

  const summaries = computeSubjectSummaries(demo.subjects, demo.records);
  const lowSubjects = summaries.filter(
    (s) => s.tier === 'Low Attendance Warning'
  );
  assert.equal(lowSubjects.length, 2);

  const dbms = summaries.find((s) => s.subject.id === 'sub-dbms');
  assert.ok(dbms);
  assert.equal(dbms.percentage, 66.7);
  assert.equal(dbms.classesNeededFor75, 3);

  const cn = summaries.find((s) => s.subject.id === 'sub-cn');
  assert.ok(cn);
  assert.equal(cn.percentage, 62.5);
  assert.equal(cn.classesNeededFor75, 4);
});

test('duplicate attendance check prevents same subject and date except self-edit', () => {
  const demo = createDemoData();
  assert.equal(
    hasDuplicateAttendance(demo.records, 'sub-ds', '2026-12-02'),
    true
  );
  assert.equal(
    hasDuplicateAttendance(demo.records, 'sub-ds', '2026-12-02', 'rec-10'),
    false
  );
  assert.equal(
    hasDuplicateAttendance(demo.records, 'sub-ds', '2026-12-04'),
    false
  );
});

test('form validators reject invalid and duplicate inputs', () => {
  const demo = createDemoData();

  assert.ok(
    validateSubjectInput(
      {
        name: '',
        code: 'CS101',
        faculty: 'Prof. X',
        semester: 'Semester 3',
        plannedClasses: 40,
      },
      demo.subjects
    )
  );

  assert.ok(
    validateSubjectInput(
      {
        name: 'Duplicate Code Course',
        code: 'B23CI0301',
        faculty: 'Prof. X',
        semester: 'Semester 3',
        plannedClasses: 40,
      },
      demo.subjects
    )
  );

  assert.equal(
    validateSubjectInput(
      {
        name: 'Operating Systems',
        code: 'B23CI0306',
        faculty: 'Prof. K. Rao',
        semester: 'Semester 3',
        plannedClasses: 40,
      },
      demo.subjects
    ),
    null
  );

  assert.ok(
    validateAttendanceInput(
      {
        subjectId: 'sub-ds',
        date: '2026-12-02',
        topic: 'Duplicate Date Test',
        status: 'Present',
        teacher: 'Dr. Ananya Kulkarni',
      },
      demo.records
    )
  );

  assert.equal(
    validateAttendanceInput(
      {
        subjectId: 'sub-ds',
        date: '2026-12-05',
        topic: 'Dynamic Programming',
        status: 'Present',
        teacher: 'Dr. Ananya Kulkarni',
      },
      demo.records
    ),
    null
  );
});

test('monthly overview, period reports, and CSV generation work accurately', () => {
  const demo = createDemoData();
  const monthly = computeMonthlyOverview(demo.records);
  assert.equal(monthly.length, 4); // Sep, Oct, Nov, Dec 2026
  assert.equal(
    monthly.reduce((acc, m) => acc + m.conducted, 0),
    demo.records.length
  );

  const weeklyRows = buildPeriodReport(demo.records, demo.subjects, 'weekly');
  assert.ok(weeklyRows.length > 0);

  const subjectRows = buildPeriodReport(demo.records, demo.subjects, 'subject');
  assert.equal(subjectRows.length, 5);

  const csv = generateAttendanceCsv(demo.records.slice(0, 2), demo.subjects);
  const lines = csv.split('\n');
  assert.equal(lines.length, 3);
  assert.ok(lines[0].includes('Subject Code,Subject Name'));
  assert.ok(lines[1].includes('B23CI0301,Data Structures'));
});
