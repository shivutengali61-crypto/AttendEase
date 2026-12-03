'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  Plus,
} from 'lucide-react';
import {
  AttendanceRecord,
  StudentProfile,
  Subject,
  computeMetrics,
  computeMonthlyOverview,
  computeSubjectSummaries,
  formatReadableDate,
} from '@/lib/attendance';
import {
  AttendanceProgressBar,
  EmptyState,
  StatusText,
  TierLabel,
} from './ui-helpers';

interface DashboardViewProps {
  profile: StudentProfile;
  subjects: Subject[];
  records: AttendanceRecord[];
  onNavigate: (tab: string) => void;
  onQuickMarkAttendance: (subjectId?: string) => void;
  onOpenAddSubject: () => void;
}

export default function DashboardView({
  profile,
  subjects,
  records,
  onNavigate,
  onQuickMarkAttendance,
  onOpenAddSubject,
}: DashboardViewProps) {
  const overall = computeMetrics(records);
  const subjectSummaries = computeSubjectSummaries(subjects, records);
  const lowAttendanceSubjects = subjectSummaries.filter(
    (s) => s.conducted > 0 && s.tier === 'Low Attendance Warning'
  );
  const monthlyOverview = computeMonthlyOverview(records);
  const subjectMap = new Map(subjects.map((s) => [s.id, s]));

  const recentRecords = [...records]
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
    .slice(0, 7);

  const maxMonthlyConducted = Math.max(
    1,
    ...monthlyOverview.map((m) => m.conducted)
  );

  return (
    <div className="space-y-6">
      {/* Academic Context Summary */}
      <section className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Academic Attendance Overview
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {profile.name}
            <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            {profile.university}
            <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            {profile.course}
            <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            {profile.semester}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <TierLabel tier={overall.tier} />
          <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
            Target threshold: 75%
          </span>
        </div>
      </section>

      {/* Primary KPI Strip */}
      <section
        aria-label="Key attendance metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Subjects
          </p>
          <p
            data-testid="kpi-total-subjects"
            className="mt-2 font-mono text-3xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-slate-100"
          >
            {subjects.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Enrolled this term
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Classes Conducted
          </p>
          <p
            data-testid="kpi-conducted"
            className="mt-2 font-mono text-3xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-slate-100"
          >
            {overall.conducted}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Recorded sessions
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Classes Attended
          </p>
          <p
            data-testid="kpi-attended"
            className="mt-2 font-mono text-3xl font-semibold tracking-tight text-emerald-700 tabular-nums dark:text-emerald-400"
          >
            {overall.present}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Marked present
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Classes Missed
          </p>
          <p
            data-testid="kpi-missed"
            className="mt-2 font-mono text-3xl font-semibold tracking-tight text-red-700 tabular-nums dark:text-red-400"
          >
            {overall.absent}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Marked absent
          </p>
        </div>

        <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-5 sm:col-span-2 lg:col-span-1 dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
            Overall Attendance
          </p>
          <p
            data-testid="kpi-percentage"
            className="mt-2 font-mono text-3xl font-semibold tracking-tight text-indigo-700 tabular-nums dark:text-indigo-300"
          >
            {overall.percentage.toFixed(1)}%
          </p>
          <p className="mt-1 text-xs text-indigo-700/80 dark:text-indigo-300/80">
            {overall.classesNeededFor75 > 0
              ? `Attend ${overall.classesNeededFor75} more to reach 75%`
              : overall.conducted > 0
                ? `Eligible · ${overall.safeSkipMargin} class buffer`
                : 'No classes logged yet'}
          </p>
        </div>
      </section>

      {/* Low Attendance Warnings Banner */}
      {lowAttendanceSubjects.length > 0 && (
        <section
          aria-label="Low attendance warnings"
          className="rounded-xl border border-red-200 bg-red-50/70 p-5 dark:border-red-900/60 dark:bg-red-950/25"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <AlertTriangle
                className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400"
                aria-hidden="true"
              />
              <h2 className="text-sm font-semibold text-red-900 dark:text-red-200">
                Low Attendance Warnings ({lowAttendanceSubjects.length}{' '}
                {lowAttendanceSubjects.length === 1 ? 'subject' : 'subjects'} below 75%)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('calculator')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 transition-colors hover:text-red-900 whitespace-nowrap dark:text-red-300 dark:hover:text-red-200"
            >
              Open Recovery Calculator
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-4 divide-y divide-red-200/70 dark:divide-red-900/50">
            {lowAttendanceSubjects.map((item) => (
              <div
                key={item.subject.id}
                className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {item.subject.name}{' '}
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      ({item.subject.code})
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-red-800 dark:text-red-300">
                    Currently <span className="font-mono font-semibold tabular-nums">{item.percentage.toFixed(1)}%</span> ({item.present}/{item.conducted}) · Attend{' '}
                    <span className="font-mono font-semibold tabular-nums">
                      {item.classesNeededFor75}
                    </span>{' '}
                    consecutive {item.classesNeededFor75 === 1 ? 'class' : 'classes'} to reach 75%
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onQuickMarkAttendance(item.subject.id)}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 whitespace-nowrap sm:self-center dark:border-red-800 dark:bg-slate-900 dark:text-red-300 dark:hover:bg-red-950/60"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Log Session
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Middle 2-Column Row: Subject-Wise Progress & Monthly Overview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Subject-wise Progress */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Subject-Wise Attendance Progress
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Live breakdown calculated from recorded sessions
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('subjects')}
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 transition-colors hover:text-indigo-800 whitespace-nowrap dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              Manage Subjects
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {subjectSummaries.length === 0 ? (
            <div className="mt-6">
              <EmptyState
                icon={<BookOpen className="h-5 w-5" />}
                title="No subjects enrolled"
                description="Add your semester subjects to begin tracking class attendance and eligibility percentages."
                actionLabel="Add First Subject"
                onAction={onOpenAddSubject}
              />
            </div>
          ) : (
            <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800/80">
              {subjectSummaries.map((item) => (
                <div key={item.subject.id} className="py-4 first:pt-1 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.subject.name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono">{item.subject.code}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        {item.subject.faculty}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                        {item.present}/{item.conducted}
                      </span>
                      <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                        {item.percentage.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="mt-2.5">
                    <AttendanceProgressBar
                      percentage={item.percentage}
                      tier={item.tier}
                    />
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <TierLabel tier={item.tier} />
                    <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      {item.conducted === 0
                        ? `0 of ${item.subject.plannedClasses} planned classes`
                        : item.classesNeededFor75 > 0
                          ? `Need +${item.classesNeededFor75} consecutive to reach 75%`
                          : `Can miss up to ${item.safeSkipMargin} and stay ≥ 75%`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Monthly Attendance Overview Chart */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Monthly Attendance Overview
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Present vs. absent classes by month
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 transition-colors hover:text-indigo-800 whitespace-nowrap dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              Full Reports
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {monthlyOverview.length === 0 ? (
            <div className="mt-6">
              <EmptyState
                icon={<CalendarCheck2 className="h-5 w-5" />}
                title="No monthly trend yet"
                description="Mark attendance records to visualize monthly participation trends."
              />
            </div>
          ) : (
            <div className="mt-6 flex flex-col justify-between">
              {/* Bar Chart */}
              <div className="flex h-52 items-end justify-around gap-4 border-b border-slate-200 pb-3 pt-4 dark:border-slate-800">
                {monthlyOverview.map((month) => {
                  const presentHeight = Math.round(
                    (month.present / maxMonthlyConducted) * 140
                  );
                  const absentHeight = Math.round(
                    (month.absent / maxMonthlyConducted) * 140
                  );
                  return (
                    <div
                      key={month.monthKey}
                      className="flex flex-1 flex-col items-center gap-2"
                    >
                      <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                        {month.percentage.toFixed(0)}%
                      </span>
                      <div className="flex h-36 items-end gap-1.5">
                        <div
                          title={`${month.label}: ${month.present} Present`}
                          className="w-5 rounded-t bg-indigo-600 transition-all duration-300 dark:bg-indigo-500"
                          style={{ height: `${Math.max(presentHeight, month.present > 0 ? 8 : 0)}px` }}
                        />
                        <div
                          title={`${month.label}: ${month.absent} Absent`}
                          className="w-5 rounded-t bg-blue-300 transition-all duration-300 dark:bg-slate-600"
                          style={{ height: `${Math.max(absentHeight, month.absent > 0 ? 8 : 0)}px` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-600 whitespace-nowrap dark:text-slate-400">
                        {month.label.split(' ')[0]}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Chart Legend & Numeric Summary */}
              <div className="mt-4 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-indigo-600 dark:bg-indigo-500" />
                    Present
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-blue-300 dark:bg-slate-600" />
                    Absent
                  </span>
                </div>
                <span className="font-mono tabular-nums">
                  {monthlyOverview.length} active months
                </span>
              </div>

              <div className="mt-5 divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800 dark:border-slate-800">
                {monthlyOverview.map((m) => (
                  <div
                    key={m.monthKey}
                    className="flex items-center justify-between py-2.5 text-xs"
                  >
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {m.label}
                    </span>
                    <div className="flex items-center gap-4 font-mono tabular-nums">
                      <span className="text-emerald-700 dark:text-emerald-400">
                        {m.present}P
                      </span>
                      <span className="text-red-700 dark:text-red-400">
                        {m.absent}A
                      </span>
                      <span className="w-12 text-right font-semibold text-slate-900 dark:text-slate-100">
                        {m.percentage.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Recent Attendance Records */}
      <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Recent Attendance Records
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Latest logged lectures and lab sessions
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('attendance')}
            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 transition-colors hover:text-indigo-800 whitespace-nowrap dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            View All Records
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {recentRecords.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon={<CalendarCheck2 className="h-5 w-5" />}
              title="No attendance records logged"
              description="Record your first class attendance to track daily sessions and calculate subject-wise percentages."
              actionLabel="Mark Attendance"
              onAction={() => onQuickMarkAttendance()}
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Subject</th>
                  <th className="px-6 py-3">Topic</th>
                  <th className="px-6 py-3">Teacher</th>
                  <th className="px-6 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {recentRecords.map((rec) => {
                  const subj = subjectMap.get(rec.subjectId);
                  return (
                    <tr
                      key={rec.id}
                      className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                    >
                      <td className="whitespace-nowrap px-6 py-3.5 font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                        {formatReadableDate(rec.date)}
                      </td>
                      <td className="px-6 py-3.5">
                        <p className="font-medium text-slate-900 dark:text-slate-100">
                          {subj?.name ?? 'Unknown Subject'}
                        </p>
                        <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                          {subj?.code ?? '—'}
                        </p>
                      </td>
                      <td className="max-w-xs truncate px-6 py-3.5 text-slate-700 dark:text-slate-300">
                        {rec.topic}
                      </td>
                      <td className="whitespace-nowrap px-6 py-3.5 text-slate-600 dark:text-slate-400">
                        {rec.teacher}
                      </td>
                      <td className="whitespace-nowrap px-6 py-3.5 text-right">
                        <StatusText status={rec.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
