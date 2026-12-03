'use client';

import React, { useMemo, useState } from 'react';
import { Download, FileBarChart2, RotateCcw, Search } from 'lucide-react';
import {
  AttendanceRecord,
  Subject,
  buildPeriodReport,
  computeMetrics,
  formatReadableDate,
  generateAttendanceCsv,
} from '@/lib/attendance';
import { EmptyState, StatusText, TierLabel } from './ui-helpers';

interface ReportsViewProps {
  subjects: Subject[];
  records: AttendanceRecord[];
  onExportToast: (message: string) => void;
}

type ReportMode = 'daily' | 'weekly' | 'monthly' | 'subject';
type SortOption = 'date-desc' | 'date-asc' | 'pct-desc' | 'pct-asc' | 'conducted-desc';

export default function ReportsView({
  subjects,
  records,
  onExportToast,
}: ReportsViewProps) {
  const [reportMode, setReportMode] = useState<ReportMode>('monthly');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('date-desc');

  const subjectMap = useMemo(
    () => new Map(subjects.map((s) => [s.id, s])),
    [subjects]
  );

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      if (dateFrom && rec.date < dateFrom) return false;
      if (dateTo && rec.date > dateTo) return false;
      if (subjectFilter !== 'All' && rec.subjectId !== subjectFilter) return false;
      if (!q) return true;
      const subj = subjectMap.get(rec.subjectId);
      return (
        rec.topic.toLowerCase().includes(q) ||
        rec.teacher.toLowerCase().includes(q) ||
        rec.remarks.toLowerCase().includes(q) ||
        rec.date.includes(q) ||
        (subj?.name.toLowerCase().includes(q) ?? false) ||
        (subj?.code.toLowerCase().includes(q) ?? false)
      );
    });
  }, [records, dateFrom, dateTo, subjectFilter, searchQuery, subjectMap]);

  const summaryMetrics = useMemo(
    () => computeMetrics(filteredRecords),
    [filteredRecords]
  );

  const periodRows = useMemo(() => {
    const rows = buildPeriodReport(filteredRecords, subjects, reportMode);
    return [...rows].sort((a, b) => {
      if (sortBy === 'date-desc') return b.key.localeCompare(a.key);
      if (sortBy === 'date-asc') return a.key.localeCompare(b.key);
      if (sortBy === 'pct-desc') return b.percentage - a.percentage;
      if (sortBy === 'pct-asc') return a.percentage - b.percentage;
      return b.conducted - a.conducted;
    });
  }, [filteredRecords, subjects, reportMode, sortBy]);

  const sortedDetailedRecords = useMemo(() => {
    return [...filteredRecords].sort((a, b) => {
      if (sortBy === 'date-asc') return a.date.localeCompare(b.date);
      return b.date.localeCompare(a.date);
    });
  }, [filteredRecords, sortBy]);

  const handleExportCsv = () => {
    if (sortedDetailedRecords.length === 0) {
      onExportToast('No records available to export for the current filters.');
      return;
    }
    const csv = generateAttendanceCsv(sortedDetailedRecords, subjects);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `attendease-report-${reportMode}-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onExportToast(
      `Exported ${sortedDetailedRecords.length} attendance records to CSV.`
    );
  };

  const resetFilters = () => {
    setDateFrom('');
    setDateTo('');
    setSubjectFilter('All');
    setSearchQuery('');
    setSortBy('date-desc');
  };

  const hasActiveFilters =
    Boolean(dateFrom) ||
    Boolean(dateTo) ||
    subjectFilter !== 'All' ||
    Boolean(searchQuery.trim());

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Attendance Reports
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Analyze daily, weekly, monthly, and subject-wise summaries or export records as CSV.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Export CSV
        </button>
      </div>

      {/* Report Mode Segmented Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          role="tablist"
          aria-label="Report period view"
        >
          {(
            [
              { id: 'daily', label: 'Daily Report' },
              { id: 'weekly', label: 'Weekly Report' },
              { id: 'monthly', label: 'Monthly Report' },
              { id: 'subject', label: 'Subject-Wise' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={reportMode === tab.id}
              onClick={() => setReportMode(tab.id)}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                reportMode === tab.id
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-800 whitespace-nowrap dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear Filters
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <label
            htmlFor="report-date-from"
            className="block text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            From Date
          </label>
          <input
            id="report-date-from"
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="report-date-to"
            className="block text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            To Date
          </label>
          <input
            id="report-date-to"
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="report-subject-filter"
            className="block text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            Subject
          </label>
          <select
            id="report-subject-filter"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            <option value="All">All Subjects</option>
            {subjects.map((subj) => (
              <option key={subj.id} value={subj.id}>
                {subj.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="report-sort-select"
            className="block text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            Sort By
          </label>
          <select
            id="report-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="pct-desc">Highest Attendance %</option>
            <option value="pct-asc">Lowest Attendance %</option>
            <option value="conducted-desc">Most Classes Conducted</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="report-search-input"
            className="block text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            Search
          </label>
          <div className="relative mt-1">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="report-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Topic, teacher..."
              className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-8 pr-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>
      </div>

      {/* Filtered Summary Strip */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs text-slate-500 dark:text-slate-400">Filtered Sessions</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            {summaryMetrics.conducted}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs text-slate-500 dark:text-slate-400">Present Summary</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {summaryMetrics.present}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs text-slate-500 dark:text-slate-400">Absent Summary</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-red-700 tabular-nums dark:text-red-400">
            {summaryMetrics.absent}
          </p>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
          <p className="text-xs text-indigo-700 dark:text-indigo-300">Report Average</p>
          <div className="mt-1 flex items-baseline justify-between gap-2">
            <p className="font-mono text-2xl font-semibold text-indigo-700 tabular-nums dark:text-indigo-300">
              {summaryMetrics.percentage.toFixed(1)}%
            </p>
            <TierLabel tier={summaryMetrics.tier} />
          </div>
        </div>
      </section>

      {/* Aggregated Summary Table */}
      <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {reportMode === 'daily'
              ? 'Daily Attendance Breakdown'
              : reportMode === 'weekly'
                ? 'Weekly Attendance Breakdown'
                : reportMode === 'monthly'
                  ? 'Monthly Attendance Breakdown'
                  : 'Subject-Wise Attendance Summary'}
          </h2>
        </div>

        {periodRows.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon={<FileBarChart2 className="h-5 w-5" />}
              title="No report rows found"
              description="No attendance records fall within the selected filters or date range."
              actionLabel={hasActiveFilters ? 'Reset Filters' : undefined}
              onAction={hasActiveFilters ? resetFilters : undefined}
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="px-6 py-3.5">
                    {reportMode === 'subject' ? 'Subject' : 'Period'}
                  </th>
                  <th className="px-6 py-3.5 text-right">Conducted</th>
                  <th className="px-6 py-3.5 text-right">Present</th>
                  <th className="px-6 py-3.5 text-right">Absent</th>
                  <th className="px-6 py-3.5 text-right">Attendance %</th>
                  <th className="px-6 py-3.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {periodRows.map((row) => (
                  <tr
                    key={row.key}
                    className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-6 py-3.5 font-medium text-slate-900 dark:text-slate-100">
                      {row.label}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5 text-right font-mono text-slate-900 tabular-nums dark:text-slate-100">
                      {row.conducted}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5 text-right font-mono text-emerald-700 tabular-nums dark:text-emerald-400">
                      {row.present}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5 text-right font-mono text-red-700 tabular-nums dark:text-red-400">
                      {row.absent}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5 text-right font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {row.percentage.toFixed(1)}%
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5 text-right">
                      <TierLabel tier={row.tier} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Matching Records Preview */}
      {sortedDetailedRecords.length > 0 && (
        <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Matching Attendance Entries ({sortedDetailedRecords.length})
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Included in CSV export
            </span>
          </div>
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
                {sortedDetailedRecords.slice(0, 15).map((rec) => {
                  const subj = subjectMap.get(rec.subjectId);
                  return (
                    <tr
                      key={rec.id}
                      className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                    >
                      <td className="whitespace-nowrap px-6 py-3 font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                        {formatReadableDate(rec.date)}
                      </td>
                      <td className="px-6 py-3 font-medium text-slate-900 dark:text-slate-100">
                        {subj?.name ?? 'Unknown'}
                      </td>
                      <td className="max-w-xs truncate px-6 py-3 text-slate-700 dark:text-slate-300">
                        {rec.topic}
                      </td>
                      <td className="whitespace-nowrap px-6 py-3 text-slate-600 dark:text-slate-400">
                        {rec.teacher}
                      </td>
                      <td className="whitespace-nowrap px-6 py-3 text-right">
                        <StatusText status={rec.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {sortedDetailedRecords.length > 15 && (
            <div className="border-t border-slate-200 px-6 py-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Showing first 15 of {sortedDetailedRecords.length} matching records. Use Export CSV for the complete file.
            </div>
          )}
        </section>
      )}
    </div>
  );
}
