'use client';

import React, { useMemo, useState } from 'react';
import {
  CalendarCheck2,
  Eye,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import {
  AttendanceRecord,
  AttendanceStatus,
  Subject,
  formatReadableDate,
  validateAttendanceInput,
} from '@/lib/attendance';
import { ConfirmDialog, EmptyState, Modal, StatusText } from './ui-helpers';

interface AttendanceViewProps {
  subjects: Subject[];
  records: AttendanceRecord[];
  openCreateRequest: { signal: number; subjectId?: string; date?: string };
  onCreateRecord: (data: {
    subjectId: string;
    date: string;
    topic: string;
    status: AttendanceStatus;
    teacher: string;
    remarks: string;
  }) => void;
  onUpdateRecord: (
    id: string,
    data: {
      subjectId: string;
      date: string;
      topic: string;
      status: AttendanceStatus;
      teacher: string;
      remarks: string;
    }
  ) => void;
  onDeleteRecord: (id: string) => void;
  onGoToSubjects: () => void;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function AttendanceView({
  subjects,
  records,
  openCreateRequest,
  onCreateRecord,
  onUpdateRecord,
  onDeleteRecord,
  onGoToSubjects,
}: AttendanceViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'All' | AttendanceStatus>('All');

  const [formOpen, setFormOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<AttendanceRecord | null>(
    null
  );
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? '');
  const [date, setDate] = useState(getTodayIso());
  const [topic, setTopic] = useState('');
  const [status, setStatus] = useState<AttendanceStatus>('Present');
  const [teacher, setTeacher] = useState(subjects[0]?.faculty ?? '');
  const [remarks, setRemarks] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [viewingRecord, setViewingRecord] = useState<AttendanceRecord | null>(
    null
  );
  const [deletingRecord, setDeletingRecord] = useState<AttendanceRecord | null>(
    null
  );

  // Sync external "Mark Attendance" triggers cleanly without cascading effects
  const [lastSignal, setLastSignal] = useState(openCreateRequest.signal);
  if (openCreateRequest.signal !== lastSignal) {
    setLastSignal(openCreateRequest.signal);
    const initialSubj =
      subjects.find((s) => s.id === openCreateRequest.subjectId) ?? subjects[0];
    setEditingRecord(null);
    setSubjectId(initialSubj?.id ?? '');
    setDate(openCreateRequest.date ?? getTodayIso());
    setTopic('');
    setStatus('Present');
    setTeacher(initialSubj?.faculty ?? '');
    setRemarks('');
    setFormError(null);
    setFormOpen(true);
  }

  const subjectMap = useMemo(
    () => new Map(subjects.map((s) => [s.id, s])),
    [subjects]
  );

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...records]
      .filter((rec) => {
        if (subjectFilter !== 'All' && rec.subjectId !== subjectFilter) {
          return false;
        }
        if (statusFilter !== 'All' && rec.status !== statusFilter) {
          return false;
        }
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
      })
      .sort(
        (a, b) =>
          b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)
      );
  }, [records, searchQuery, subjectFilter, statusFilter, subjectMap]);

  const openAddModal = (presetSubjectId?: string) => {
    const initialSubj =
      subjects.find((s) => s.id === presetSubjectId) ?? subjects[0];
    setEditingRecord(null);
    setSubjectId(initialSubj?.id ?? '');
    setDate(getTodayIso());
    setTopic('');
    setStatus('Present');
    setTeacher(initialSubj?.faculty ?? '');
    setRemarks('');
    setFormError(null);
    setFormOpen(true);
  };

  const openEditModal = (rec: AttendanceRecord) => {
    setEditingRecord(rec);
    setSubjectId(rec.subjectId);
    setDate(rec.date);
    setTopic(rec.topic);
    setStatus(rec.status);
    setTeacher(rec.teacher);
    setRemarks(rec.remarks);
    setFormError(null);
    setFormOpen(true);
  };

  const handleSubjectSelectChange = (newSubjectId: string) => {
    setSubjectId(newSubjectId);
    const chosen = subjectMap.get(newSubjectId);
    if (chosen && !editingRecord) {
      setTeacher(chosen.faculty);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateAttendanceInput(
      { subjectId, date, topic, status, teacher },
      records,
      editingRecord?.id
    );
    if (error) {
      setFormError(error);
      return;
    }

    const payload = {
      subjectId,
      date,
      topic: topic.trim(),
      status,
      teacher: teacher.trim(),
      remarks: remarks.trim(),
    };

    if (editingRecord) {
      onUpdateRecord(editingRecord.id, payload);
    } else {
      onCreateRecord(payload);
    }

    setFormOpen(false);
    setFormError(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Attendance Records
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Log daily lectures, edit statuses, and maintain an auditable session register.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openAddModal()}
          disabled={subjects.length === 0}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Attendance
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topic, teacher, subject..."
              aria-label="Search attendance records"
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </div>

          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            aria-label="Filter by subject"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="All">All Subjects</option>
            {subjects.map((subj) => (
              <option key={subj.id} value={subj.id}>
                {subj.name} ({subj.code})
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <div
            className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
            role="group"
            aria-label="Filter by status"
          >
            {(['All', 'Present', 'Absent'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setStatusFilter(option)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  statusFilter === option
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap dark:text-slate-400">
            {filteredRecords.length} {filteredRecords.length === 1 ? 'record' : 'records'}
          </span>
        </div>
      </div>

      {/* Table or Empty State */}
      {subjects.length === 0 ? (
        <EmptyState
          icon={<CalendarCheck2 className="h-5 w-5" />}
          title="Add a subject before recording attendance"
          description="Attendance entries are linked to your enrolled subjects. Create at least one subject first."
          actionLabel="Go to Subjects"
          onAction={onGoToSubjects}
        />
      ) : records.length === 0 ? (
        <EmptyState
          icon={<CalendarCheck2 className="h-5 w-5" />}
          title="No attendance records yet"
          description="Log your first class session with date, topic, status, and faculty details."
          actionLabel="Add First Record"
          onAction={() => openAddModal()}
        />
      ) : filteredRecords.length === 0 ? (
        <EmptyState
          icon={<Search className="h-5 w-5" />}
          title="No records match these filters"
          description="Adjust your search term, subject filter, or attendance status filter."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearchQuery('');
            setSubjectFilter('All');
            setStatusFilter('All');
          }}
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Subject</th>
                  <th className="px-5 py-3.5">Class / Topic</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Teacher</th>
                  <th className="px-5 py-3.5">Remarks</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filteredRecords.map((rec) => {
                  const subj = subjectMap.get(rec.subjectId);
                  return (
                    <tr
                      key={rec.id}
                      className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                    >
                      <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                        {formatReadableDate(rec.date)}
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-slate-900 dark:text-slate-100">
                          {subj?.name ?? 'Unknown'}
                        </p>
                        <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                          {subj?.code ?? '—'}
                        </p>
                      </td>
                      <td className="max-w-xs truncate px-5 py-3.5 text-slate-800 dark:text-slate-200">
                        {rec.topic}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <StatusText status={rec.status} />
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-slate-600 dark:text-slate-400">
                        {rec.teacher}
                      </td>
                      <td className="max-w-[180px] truncate px-5 py-3.5 text-xs text-slate-500 dark:text-slate-400">
                        {rec.remarks || '—'}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setViewingRecord(rec)}
                            aria-label={`View record for ${subj?.name ?? 'subject'} on ${rec.date}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
                          >
                            <Eye className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(rec)}
                            aria-label={`Edit record for ${subj?.name ?? 'subject'} on ${rec.date}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                          >
                            <Pencil className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingRecord(rec)}
                            aria-label={`Delete record for ${subj?.name ?? 'subject'} on ${rec.date}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 dark:text-slate-400 dark:hover:bg-red-950/50 dark:hover:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Attendance Modal */}
      <Modal
        open={formOpen}
        title={editingRecord ? 'Edit Attendance Record' : 'Add Attendance Record'}
        description="Duplicate entries for the same subject and date are automatically prevented."
        onClose={() => setFormOpen(false)}
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {formError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
            >
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="attendance-subject-select"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Subject
              </label>
              <select
                id="attendance-subject-select"
                value={subjectId}
                onChange={(e) => handleSubjectSelectChange(e.target.value)}
                required
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {subjects.map((subj) => (
                  <option key={subj.id} value={subj.id}>
                    {subj.name} ({subj.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="attendance-date-input"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Attendance Date
              </label>
              <input
                id="attendance-date-input"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="attendance-topic-input"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Class / Topic Description
            </label>
            <input
              id="attendance-topic-input"
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Dynamic Programming & Memoization"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <fieldset>
              <legend className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Attendance Status
              </legend>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {(['Present', 'Absent'] as const).map((option) => (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                      status === option
                        ? option === 'Present'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-red-600 bg-red-50 text-red-800 dark:border-red-500 dark:bg-red-950/40 dark:text-red-300'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance-status"
                      value={option}
                      checked={status === option}
                      onChange={() => setStatus(option)}
                      className="sr-only"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="attendance-teacher-input"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Teacher Name
              </label>
              <input
                id="attendance-teacher-input"
                type="text"
                required
                value={teacher}
                onChange={(e) => setTeacher(e.target.value)}
                placeholder="e.g., Dr. Ananya Kulkarni"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="attendance-remarks-input"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Remarks <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <textarea
              id="attendance-remarks-input"
              rows={2}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Lab notes, quiz info, or absence reason..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 whitespace-nowrap"
            >
              {editingRecord ? 'Update Record' : 'Save Attendance'}
            </button>
          </div>
        </form>
      </Modal>

      {/* View Record Details Modal */}
      <Modal
        open={Boolean(viewingRecord)}
        title="Attendance Session Details"
        onClose={() => setViewingRecord(null)}
        maxWidthClass="max-w-md"
      >
        {viewingRecord && (() => {
          const subj = subjectMap.get(viewingRecord.subjectId);
          return (
            <dl className="divide-y divide-slate-100 text-sm dark:divide-slate-800">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500 dark:text-slate-400">Subject</dt>
                <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                  {subj?.name ?? 'Unknown'}{' '}
                  <span className="font-mono text-xs text-slate-500">
                    ({subj?.code ?? '—'})
                  </span>
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500 dark:text-slate-400">Date</dt>
                <dd className="font-mono text-slate-900 tabular-nums dark:text-slate-100">
                  {formatReadableDate(viewingRecord.date)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500 dark:text-slate-400">Status</dt>
                <dd>
                  <StatusText status={viewingRecord.status} />
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500 dark:text-slate-400">Teacher</dt>
                <dd className="text-right text-slate-900 dark:text-slate-100">
                  {viewingRecord.teacher}
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="text-slate-500 dark:text-slate-400">Class / Topic</dt>
                <dd className="mt-1 text-slate-900 dark:text-slate-100">
                  {viewingRecord.topic}
                </dd>
              </div>
              <div className="py-2.5">
                <dt className="text-slate-500 dark:text-slate-400">Remarks</dt>
                <dd className="mt-1 text-slate-700 dark:text-slate-300">
                  {viewingRecord.remarks || 'No remarks recorded.'}
                </dd>
              </div>
            </dl>
          );
        })()}
      </Modal>

      {/* Delete Record Confirmation */}
      <ConfirmDialog
        open={Boolean(deletingRecord)}
        title="Delete Attendance Record"
        message={
          deletingRecord
            ? `Delete the ${deletingRecord.status.toLowerCase()} record on ${formatReadableDate(
                deletingRecord.date
              )} for "${deletingRecord.topic}"? Attendance percentages will recalculate immediately.`
            : ''
        }
        confirmLabel="Delete Record"
        destructive
        onConfirm={() => {
          if (deletingRecord) {
            onDeleteRecord(deletingRecord.id);
            setDeletingRecord(null);
          }
        }}
        onCancel={() => setDeletingRecord(null)}
      />
    </div>
  );
}
