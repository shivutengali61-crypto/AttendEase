'use client';

import React, { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import {
  AttendanceRecord,
  Subject,
  calculateAttendancePercentage,
  calculateClassesNeededFor75,
  calculateSafeSkipMargin,
  computeMetrics,
  computeSubjectSummaries,
  getAttendanceTier,
} from '@/lib/attendance';
import { AttendanceProgressBar, EmptyState, TierLabel } from './ui-helpers';

interface CalculatorViewProps {
  subjects: Subject[];
  records: AttendanceRecord[];
}

export default function CalculatorView({
  subjects,
  records,
}: CalculatorViewProps) {
  const overall = useMemo(() => computeMetrics(records), [records]);
  const subjectSummaries = useMemo(
    () => computeSubjectSummaries(subjects, records),
    [subjects, records]
  );

  // Interactive "What-If" projection simulator
  const [selectedSource, setSelectedSource] = useState<string>('overall');
  const [futurePresent, setFuturePresent] = useState<number>(3);
  const [futureAbsent, setFutureAbsent] = useState<number>(0);

  const baseCounts = useMemo(() => {
    if (selectedSource === 'overall') {
      return {
        label: 'Overall Attendance',
        present: overall.present,
        conducted: overall.conducted,
      };
    }
    const found = subjectSummaries.find((s) => s.subject.id === selectedSource);
    if (!found) {
      return {
        label: 'Overall Attendance',
        present: overall.present,
        conducted: overall.conducted,
      };
    }
    return {
      label: `${found.subject.name} (${found.subject.code})`,
      present: found.present,
      conducted: found.conducted,
    };
  }, [selectedSource, overall, subjectSummaries]);

  const projectedPresent = baseCounts.present + Math.max(0, futurePresent);
  const projectedConducted =
    baseCounts.conducted + Math.max(0, futurePresent) + Math.max(0, futureAbsent);
  const projectedPercentage = calculateAttendancePercentage(
    projectedPresent,
    projectedConducted
  );
  const projectedTier = getAttendanceTier(projectedPresent, projectedConducted);
  const projectedClassesNeeded = calculateClassesNeededFor75(
    projectedPresent,
    projectedConducted
  );
  const projectedSkipMargin = calculateSafeSkipMargin(
    projectedPresent,
    projectedConducted
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Attendance Calculator
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Automatic eligibility analytics using{' '}
          <span className="font-mono text-xs text-slate-800 dark:text-slate-200">
            (Present ÷ Total Conducted) × 100
          </span>{' '}
          with exact 75% recovery counts.
        </p>
      </div>

      {/* Overall Summary Metrics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-5 dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
            Overall Percentage
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold text-indigo-700 tabular-nums dark:text-indigo-300">
            {overall.percentage.toFixed(1)}%
          </p>
          <div className="mt-2">
            <TierLabel tier={overall.tier} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Conducted
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            {overall.conducted}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            All logged sessions
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Present
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {overall.present}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Classes attended
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Absent
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold text-red-700 tabular-nums dark:text-red-400">
            {overall.absent}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Classes missed
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            75% Requirement
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            {overall.classesNeededFor75}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {overall.classesNeededFor75 > 0
              ? 'Consecutive classes needed'
              : `Safe margin: ${overall.safeSkipMargin} classes`}
          </p>
        </div>
      </section>

      {/* Indicator Legend */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          Eligibility Indicators:
        </span>
        <span className="inline-flex items-center gap-2">
          <TierLabel tier="Good" />
          <span>85% and above</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <TierLabel tier="Satisfactory" />
          <span>75% to 84.9%</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <TierLabel tier="Low Attendance Warning" />
          <span>Below 75%</span>
        </span>
      </div>

      {/* Subject-Wise Breakdown Table */}
      <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Subject-Wise 75% Eligibility Breakdown
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Exact minimum consecutive classes required to reach 75% assuming all future sessions are attended.
          </p>
        </div>

        {subjectSummaries.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon={<Calculator className="h-5 w-5" />}
              title="No subjects to calculate"
              description="Add subjects and attendance records to see automatic eligibility calculations."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="px-5 py-3.5">Subject</th>
                  <th className="px-5 py-3.5 text-right">Present</th>
                  <th className="px-5 py-3.5 text-right">Absent</th>
                  <th className="px-5 py-3.5 text-right">Conducted</th>
                  <th className="px-5 py-3.5">Attendance %</th>
                  <th className="px-5 py-3.5">Indicator</th>
                  <th className="px-5 py-3.5 text-right">Action for 75%</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {subjectSummaries.map((item) => (
                  <tr
                    key={item.subject.id}
                    className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        {item.subject.name}
                      </p>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {item.subject.code}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right font-mono text-emerald-700 tabular-nums dark:text-emerald-400">
                      {item.present}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right font-mono text-red-700 tabular-nums dark:text-red-400">
                      {item.absent}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right font-mono text-slate-900 tabular-nums dark:text-slate-100">
                      {item.conducted}
                    </td>
                    <td className="min-w-[150px] px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex-1">
                          <AttendanceProgressBar
                            percentage={item.percentage}
                            tier={item.tier}
                          />
                        </div>
                        <span className="w-12 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                          {item.percentage.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <TierLabel tier={item.tier} />
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right text-xs">
                      {item.conducted === 0 ? (
                        <span className="text-slate-500 dark:text-slate-400">
                          No classes yet
                        </span>
                      ) : item.classesNeededFor75 > 0 ? (
                        <span className="font-semibold text-red-700 dark:text-red-400">
                          Attend{' '}
                          <span className="font-mono tabular-nums">
                            +{item.classesNeededFor75}
                          </span>{' '}
                          consecutive
                        </span>
                      ) : (
                        <span className="text-emerald-700 dark:text-emerald-400">
                          On track · Can miss{' '}
                          <span className="font-mono font-semibold tabular-nums">
                            {item.safeSkipMargin}
                          </span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Interactive Projection Simulator */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            What-If Attendance Simulator
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Simulate attending or missing upcoming classes to see how your percentage changes before it happens.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div>
              <label
                htmlFor="simulator-source-select"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Select Scope
              </label>
              <select
                id="simulator-source-select"
                value={selectedSource}
                onChange={(e) => setSelectedSource(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="overall">Overall Attendance (All Subjects)</option>
                {subjects.map((subj) => (
                  <option key={subj.id} value={subj.id}>
                    {subj.name} ({subj.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sim-future-present"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Upcoming Classes Attended
                </label>
                <input
                  id="sim-future-present"
                  type="number"
                  min={0}
                  max={100}
                  value={futurePresent}
                  onChange={(e) =>
                    setFuturePresent(Math.max(0, Number(e.target.value) || 0))
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label
                  htmlFor="sim-future-absent"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Upcoming Classes Missed
                </label>
                <input
                  id="sim-future-absent"
                  type="number"
                  min={0}
                  max={100}
                  value={futureAbsent}
                  onChange={(e) =>
                    setFutureAbsent(Math.max(0, Number(e.target.value) || 0))
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950/60">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Projected Result · {baseCounts.label}
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <span className="font-mono text-3xl font-semibold text-indigo-700 tabular-nums dark:text-indigo-300">
                  {projectedPercentage.toFixed(1)}%
                </span>
                <TierLabel tier={projectedTier} />
              </div>
              <p className="mt-2 font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                {projectedPresent} Present / {projectedConducted} Conducted
              </p>
              <div className="mt-3">
                <AttendanceProgressBar
                  percentage={projectedPercentage}
                  tier={projectedTier}
                />
              </div>
            </div>
            <p className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {projectedClassesNeeded > 0
                ? `Still need ${projectedClassesNeeded} additional consecutive ${
                    projectedClassesNeeded === 1 ? 'class' : 'classes'
                  } to hit 75%.`
                : `Meets 75% threshold with a ${projectedSkipMargin}-class safety buffer.`}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
