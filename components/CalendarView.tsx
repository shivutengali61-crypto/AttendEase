'use client';

import React, { useMemo, useState } from 'react';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import {
  AttendanceRecord,
  Subject,
  formatReadableDate,
} from '@/lib/attendance';
import { StatusText } from './ui-helpers';

interface CalendarViewProps {
  subjects: Subject[];
  records: AttendanceRecord[];
  onQuickMarkForDate: (date: string) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarView({
  subjects,
  records,
  onQuickMarkForDate,
}: CalendarViewProps) {
  // Default to latest record's month so users immediately see populated attendance dates
  const initialDate = useMemo(() => {
    if (records.length > 0) {
      const latest = [...records].sort((a, b) => b.date.localeCompare(a.date))[0]
        .date;
      const [y, m] = latest.split('-').map(Number);
      return { year: y, month: m - 1, selected: latest };
    }
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    const d = String(now.getDate()).padStart(2, '0');
    return {
      year: y,
      month: m,
      selected: `${y}-${String(m + 1).padStart(2, '0')}-${d}`,
    };
  }, [records]);

  const [viewYear, setViewYear] = useState(initialDate.year);
  const [viewMonth, setViewMonth] = useState(initialDate.month);
  const [selectedDate, setSelectedDate] = useState(initialDate.selected);

  const subjectMap = useMemo(
    () => new Map(subjects.map((s) => [s.id, s])),
    [subjects]
  );

  const recordsByDate = useMemo(() => {
    const map = new Map<string, AttendanceRecord[]>();
    for (const rec of records) {
      const list = map.get(rec.date) ?? [];
      list.push(rec);
      map.set(rec.date, list);
    }
    return map;
  }, [records]);

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString(
    'en-US',
    { month: 'long', year: 'numeric' }
  );

  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const calendarCells = useMemo(() => {
    const cells: Array<{ iso: string | null; day: number | null }> = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push({ iso: null, day: null });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(
        day
      ).padStart(2, '0')}`;
      cells.push({ iso, day });
    }
    return cells;
  }, [firstDayOfWeek, daysInMonth, viewYear, viewMonth]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    const d = String(now.getDate()).padStart(2, '0');
    setViewYear(y);
    setViewMonth(m);
    setSelectedDate(`${y}-${String(m + 1).padStart(2, '0')}-${d}`);
  };

  const selectedRecords = recordsByDate.get(selectedDate) ?? [];

  // Summary for active viewed month
  const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`;
  const monthRecords = records.filter((r) => r.date.startsWith(monthPrefix));
  const monthPresent = monthRecords.filter((r) => r.status === 'Present').length;
  const monthAbsent = monthRecords.length - monthPresent;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Attendance Calendar
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Inspect daily attendance patterns across months and click any date to review session logs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Monthly Calendar Grid */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {monthLabel}
              </h2>
              <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {monthRecords.length} sessions · {monthPresent} Present · {monthAbsent} Absent
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrevMonth}
                aria-label="Previous month"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToday}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Today
              </button>
              <button
                type="button"
                onClick={goNextMonth}
                aria-label="Next month"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Weekday Headers */}
          <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
            {WEEKDAYS.map((day) => (
              <div key={day} className="py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="mt-1 grid grid-cols-7 gap-1.5">
            {calendarCells.map((cell, index) => {
              if (!cell.iso || cell.day === null) {
                return (
                  <div
                    key={`empty-${index}`}
                    className="h-20 rounded-lg bg-slate-50/60 dark:bg-slate-950/30"
                  />
                );
              }

              const dayRecords = recordsByDate.get(cell.iso) ?? [];
              const presentCount = dayRecords.filter(
                (r) => r.status === 'Present'
              ).length;
              const absentCount = dayRecords.length - presentCount;
              const isSelected = cell.iso === selectedDate;

              return (
                <button
                  key={cell.iso}
                  type="button"
                  onClick={() => setSelectedDate(cell.iso!)}
                  aria-label={`${formatReadableDate(cell.iso)}: ${presentCount} present, ${absentCount} absent`}
                  aria-pressed={isSelected}
                  className={`flex h-20 flex-col justify-between rounded-lg border p-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/70 dark:border-indigo-400 dark:bg-indigo-950/50'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      isSelected
                        ? 'text-indigo-700 dark:text-indigo-300'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {cell.day}
                  </span>

                  {dayRecords.length > 0 && (
                    <div className="space-y-0.5 font-mono text-[11px] leading-tight tabular-nums">
                      {presentCount > 0 && (
                        <div className="truncate font-medium text-emerald-700 dark:text-emerald-400">
                          {presentCount}P
                        </div>
                      )}
                      {absentCount > 0 && (
                        <div className="truncate font-medium text-red-700 dark:text-red-400">
                          {absentCount}A
                        </div>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Calendar Legend */}
          <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-slate-200 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
            <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
              P = Present sessions
            </span>
            <span className="font-mono font-semibold text-red-700 dark:text-red-400">
              A = Absent sessions
            </span>
            <span>Select any day to inspect details</span>
          </div>
        </section>

        {/* Selected Date Details Inspector */}
        <section className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Selected Date
              </p>
              <h2 className="mt-0.5 text-base font-semibold text-slate-900 dark:text-slate-100">
                {formatReadableDate(selectedDate)}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onQuickMarkForDate(selectedDate)}
              disabled={subjects.length === 0}
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-50 whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Entry
            </button>
          </div>

          {selectedRecords.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <CalendarDays className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm font-medium text-slate-900 dark:text-slate-100">
                No classes logged
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                No attendance records exist for {formatReadableDate(selectedDate)}.
              </p>
            </div>
          ) : (
            <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {selectedRecords.map((rec) => {
                const subj = subjectMap.get(rec.subjectId);
                return (
                  <div key={rec.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {subj?.name ?? 'Unknown Subject'}
                        </p>
                        <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                          {subj?.code ?? '—'}
                        </p>
                      </div>
                      <StatusText status={rec.status} />
                    </div>
                    <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
                      {rec.topic}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Faculty: {rec.teacher}
                    </p>
                    {rec.remarks && (
                      <p className="mt-1 text-xs italic text-slate-500 dark:text-slate-400">
                        Remarks: {rec.remarks}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
