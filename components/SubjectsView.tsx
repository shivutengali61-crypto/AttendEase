'use client';

import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Eye,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import {
  AttendanceRecord,
  Subject,
  SubjectSummary,
  computeSubjectSummaries,
  formatReadableDate,
  validateSubjectInput,
} from '@/lib/attendance';
import {
  AttendanceProgressBar,
  ConfirmDialog,
  EmptyState,
  Modal,
  StatusText,
  TierLabel,
} from './ui-helpers';

interface SubjectsViewProps {
  subjects: Subject[];
  records: AttendanceRecord[];
  defaultSemester: string;
  openCreateSignal: number;
  onCreateSubject: (data: {
    name: string;
    code: string;
    faculty: string;
    semester: string;
    plannedClasses: number;
  }) => void;
  onUpdateSubject: (
    id: string,
    data: {
      name: string;
      code: string;
      faculty: string;
      semester: string;
      plannedClasses: number;
    }
  ) => void;
  onDeleteSubject: (id: string) => void;
  onQuickMarkAttendance: (subjectId: string) => void;
}

export default function SubjectsView({
  subjects,
  records,
  defaultSemester,
  openCreateSignal,
  onCreateSubject,
  onUpdateSubject,
  onDeleteSubject,
  onQuickMarkAttendance,
}: SubjectsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [semesterFilter, setSemesterFilter] = useState('All');

  const [formOpen, setFormOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [faculty, setFaculty] = useState('');
  const [semester, setSemester] = useState(defaultSemester);
  const [plannedClasses, setPlannedClasses] = useState('40');
  const [formError, setFormError] = useState<string | null>(null);

  const [viewingSummary, setViewingSummary] = useState<SubjectSummary | null>(
    null
  );
  const [deletingSubject, setDeletingSubject] = useState<Subject | null>(null);

  // Allow dashboard CTA to trigger Add Subject modal cleanly
  const [lastSignal, setLastSignal] = useState(openCreateSignal);
  if (openCreateSignal !== lastSignal) {
    setLastSignal(openCreateSignal);
    setEditingSubject(null);
    setName('');
    setCode('');
    setFaculty('');
    setSemester(defaultSemester);
    setPlannedClasses('40');
    setFormError(null);
    setFormOpen(true);
  }

  const summaries = useMemo(
    () => computeSubjectSummaries(subjects, records),
    [subjects, records]
  );

  const availableSemesters = useMemo(() => {
    const set = new Set(subjects.map((s) => s.semester));
    return ['All', ...Array.from(set).sort()];
  }, [subjects]);

  const filteredSummaries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return summaries.filter((item) => {
      if (semesterFilter !== 'All' && item.subject.semester !== semesterFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.subject.name.toLowerCase().includes(q) ||
        item.subject.code.toLowerCase().includes(q) ||
        item.subject.faculty.toLowerCase().includes(q)
      );
    });
  }, [summaries, searchQuery, semesterFilter]);

  const openAddModal = () => {
    setEditingSubject(null);
    setName('');
    setCode('');
    setFaculty('');
    setSemester(defaultSemester);
    setPlannedClasses('40');
    setFormError(null);
    setFormOpen(true);
  };

  const openEditModal = (subj: Subject) => {
    setEditingSubject(subj);
    setName(subj.name);
    setCode(subj.code);
    setFaculty(subj.faculty);
    setSemester(subj.semester);
    setPlannedClasses(String(subj.plannedClasses));
    setFormError(null);
    setFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedClasses = Number(plannedClasses);
    const error = validateSubjectInput(
      {
        name,
        code,
        faculty,
        semester,
        plannedClasses: parsedClasses,
      },
      subjects,
      editingSubject?.id
    );
    if (error) {
      setFormError(error);
      return;
    }

    const payload = {
      name: name.trim(),
      code: code.trim().toUpperCase(),
      faculty: faculty.trim(),
      semester: semester.trim(),
      plannedClasses: Math.round(parsedClasses),
    };

    if (editingSubject) {
      onUpdateSubject(editingSubject.id, payload);
    } else {
      onCreateSubject(payload);
    }

    setFormOpen(false);
    setFormError(null);
  };

  const linkedRecordCount = deletingSubject
    ? records.filter((r) => r.subjectId === deletingSubject.id).length
    : 0;

  const viewingRecords = viewingSummary
    ? records
        .filter((r) => r.subjectId === viewingSummary.subject.id)
        .sort((a, b) => b.date.localeCompare(a.date))
    : [];

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Subject Management
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Manage enrolled courses, assigned faculty, and semester lecture targets.
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Subject
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by subject name, code, or faculty..."
            aria-label="Search subjects"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
        <div className="flex items-center gap-3">
          <label
            htmlFor="subject-semester-filter"
            className="text-xs font-medium text-slate-600 whitespace-nowrap dark:text-slate-400"
          >
            Semester:
          </label>
          <select
            id="subject-semester-filter"
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {availableSemesters.map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>
          <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap dark:text-slate-400">
            {filteredSummaries.length} of {subjects.length}
          </span>
        </div>
      </div>

      {/* Subject List */}
      {subjects.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-5 w-5" />}
          title="No subjects added yet"
          description="Create your first university subject with its code, faculty name, and planned class count."
          actionLabel="Add Subject"
          onAction={openAddModal}
        />
      ) : filteredSummaries.length === 0 ? (
        <EmptyState
          icon={<Search className="h-5 w-5" />}
          title="No matching subjects"
          description="Try clearing your search filter or choosing another semester."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearchQuery('');
            setSemesterFilter('All');
          }}
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="px-5 py-3.5">Subject</th>
                  <th className="px-5 py-3.5">Faculty</th>
                  <th className="px-5 py-3.5">Semester</th>
                  <th className="px-5 py-3.5 text-right">Planned</th>
                  <th className="px-5 py-3.5 text-right">Attended</th>
                  <th className="px-5 py-3.5">Progress</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filteredSummaries.map((item) => (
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
                    <td className="whitespace-nowrap px-5 py-4 text-slate-700 dark:text-slate-300">
                      {item.subject.faculty}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-slate-600 dark:text-slate-400">
                      {item.subject.semester}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                      {item.subject.plannedClasses}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right font-mono text-xs text-slate-900 tabular-nums dark:text-slate-100">
                      {item.present}/{item.conducted}
                    </td>
                    <td className="min-w-[140px] px-5 py-4">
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
                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setViewingSummary(item)}
                          aria-label={`View details for ${item.subject.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(item.subject)}
                          aria-label={`Edit ${item.subject.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                        >
                          <Pencil className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingSubject(item.subject)}
                          aria-label={`Delete ${item.subject.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 dark:text-slate-400 dark:hover:bg-red-950/50 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Subject Modal */}
      <Modal
        open={formOpen}
        title={editingSubject ? 'Edit Subject' : 'Add New Subject'}
        description={
          editingSubject
            ? 'Update course metadata, assigned faculty, or total planned classes.'
            : 'Register a course to track lectures and calculate attendance eligibility.'
        }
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

          <div>
            <label
              htmlFor="subject-name-input"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Subject Name
            </label>
            <input
              id="subject-name-input"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Operating Systems"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="subject-code-input"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Subject Code
              </label>
              <input
                id="subject-code-input"
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g., B23CI0306"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="subject-classes-input"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Total Planned Classes
              </label>
              <input
                id="subject-classes-input"
                type="number"
                min={1}
                max={300}
                required
                value={plannedClasses}
                onChange={(e) => setPlannedClasses(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="subject-faculty-input"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Faculty / Teacher Name
              </label>
              <input
                id="subject-faculty-input"
                type="text"
                required
                value={faculty}
                onChange={(e) => setFaculty(e.target.value)}
                placeholder="e.g., Dr. Kavitha Sharma"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="subject-semester-input"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Semester
              </label>
              <input
                id="subject-semester-input"
                type="text"
                required
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                placeholder="e.g., Semester 3"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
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
              {editingSubject ? 'Save Changes' : 'Create Subject'}
            </button>
          </div>
        </form>
      </Modal>

      {/* View Subject Details Modal */}
      <Modal
        open={Boolean(viewingSummary)}
        title={viewingSummary?.subject.name ?? 'Subject Details'}
        description={
          viewingSummary
            ? `${viewingSummary.subject.code} · ${viewingSummary.subject.faculty} · ${viewingSummary.subject.semester}`
            : undefined
        }
        onClose={() => setViewingSummary(null)}
        maxWidthClass="max-w-2xl"
      >
        {viewingSummary && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400">Conducted</p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {viewingSummary.conducted}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400">Present</p>
                <p className="mt-1 font-mono text-xl font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {viewingSummary.present}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400">Absent</p>
                <p className="mt-1 font-mono text-xl font-semibold text-red-700 tabular-nums dark:text-red-400">
                  {viewingSummary.absent}
                </p>
              </div>
              <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-3 dark:border-indigo-900/60 dark:bg-indigo-950/30">
                <p className="text-xs text-indigo-700 dark:text-indigo-300">Percentage</p>
                <p className="mt-1 font-mono text-xl font-semibold text-indigo-700 tabular-nums dark:text-indigo-300">
                  {viewingSummary.percentage.toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm dark:border-slate-800">
              <div className="flex items-center gap-3">
                <TierLabel tier={viewingSummary.tier} />
                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  {viewingSummary.classesNeededFor75 > 0
                    ? `Attend ${viewingSummary.classesNeededFor75} consecutive classes to reach 75%`
                    : `Planned semester total: ${viewingSummary.subject.plannedClasses} classes`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const sid = viewingSummary.subject.id;
                  setViewingSummary(null);
                  onQuickMarkAttendance(sid);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Log Class
              </button>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Session History ({viewingRecords.length})
              </h3>
              {viewingRecords.length === 0 ? (
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  No attendance sessions logged for this subject yet.
                </p>
              ) : (
                <div className="mt-2 max-h-60 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
                        <th className="px-3.5 py-2">Date</th>
                        <th className="px-3.5 py-2">Topic</th>
                        <th className="px-3.5 py-2 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {viewingRecords.map((rec) => (
                        <tr key={rec.id}>
                          <td className="whitespace-nowrap px-3.5 py-2.5 font-mono text-slate-600 tabular-nums dark:text-slate-400">
                            {formatReadableDate(rec.date)}
                          </td>
                          <td className="px-3.5 py-2.5 text-slate-800 dark:text-slate-200">
                            {rec.topic}
                          </td>
                          <td className="whitespace-nowrap px-3.5 py-2.5 text-right">
                            <StatusText status={rec.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Subject Confirmation */}
      <ConfirmDialog
        open={Boolean(deletingSubject)}
        title="Delete Subject"
        message={
          deletingSubject
            ? `Are you sure you want to delete "${deletingSubject.name}" (${deletingSubject.code})? ${
                linkedRecordCount > 0
                  ? `This will also permanently remove ${linkedRecordCount} associated attendance ${
                      linkedRecordCount === 1 ? 'record' : 'records'
                    } to keep reports consistent.`
                  : 'No attendance records are linked to this subject.'
              }`
            : ''
        }
        confirmLabel="Delete Subject"
        destructive
        onConfirm={() => {
          if (deletingSubject) {
            onDeleteSubject(deletingSubject.id);
            setDeletingSubject(null);
          }
        }}
        onCancel={() => setDeletingSubject(null)}
      />
    </div>
  );
}
