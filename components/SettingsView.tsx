'use client';

import React, { useState } from 'react';
import { Moon, RotateCcw, Save, Sun, Trash2 } from 'lucide-react';
import { StudentProfile, ThemeMode } from '@/lib/attendance';
import { ConfirmDialog } from './ui-helpers';

interface SettingsViewProps {
  profile: StudentProfile;
  theme: ThemeMode;
  subjectCount: number;
  recordCount: number;
  onUpdateProfile: (profile: StudentProfile) => void;
  onToggleTheme: (theme: ThemeMode) => void;
  onResetDemoData: () => void;
  onClearAllData: () => void;
}

export default function SettingsView({
  profile,
  theme,
  subjectCount,
  recordCount,
  onUpdateProfile,
  onToggleTheme,
  onResetDemoData,
  onClearAllData,
}: SettingsViewProps) {
  const [name, setName] = useState(profile.name);
  const [university, setUniversity] = useState(profile.university);
  const [course, setCourse] = useState(profile.course);
  const [semester, setSemester] = useState(profile.semester);
  const [academicYear, setAcademicYear] = useState(profile.academicYear);
  const [formError, setFormError] = useState<string | null>(null);

  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !name.trim() ||
      !university.trim() ||
      !course.trim() ||
      !semester.trim() ||
      !academicYear.trim()
    ) {
      setFormError('All student profile fields are required.');
      return;
    }
    setFormError(null);
    onUpdateProfile({
      name: name.trim(),
      university: university.trim(),
      course: course.trim(),
      semester: semester.trim(),
      academicYear: academicYear.trim(),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Settings & Preferences
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Configure student profile details, dashboard appearance, and Local Storage data controls.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Student Profile Form */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Student Profile
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Displayed in your sidebar identity and dashboard academic header.
            </p>
          </div>

          <form onSubmit={handleSaveProfile} noValidate className="mt-5 space-y-4">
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
                  htmlFor="profile-name-input"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Student Name
                </label>
                <input
                  id="profile-name-input"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-university-input"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  University Name
                </label>
                <input
                  id="profile-university-input"
                  type="text"
                  required
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="profile-course-input"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Course & Branch
              </label>
              <input
                id="profile-course-input"
                type="text"
                required
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="profile-semester-input"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Semester
                </label>
                <input
                  id="profile-semester-input"
                  type="text"
                  required
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-year-input"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Academic Year
                </label>
                <input
                  id="profile-year-input"
                  type="text"
                  required
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 whitespace-nowrap"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                Save Profile
              </button>
            </div>
          </form>
        </section>

        {/* Right Column: Theme + Data Controls */}
        <div className="space-y-6 lg:col-span-5">
          {/* Appearance */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Appearance
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Switch between clean light mode and low-glare dark mode.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onToggleTheme('light')}
                aria-pressed={theme === 'light'}
                className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
                  theme === 'light'
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/50 dark:text-indigo-300'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Sun className="h-4 w-4" aria-hidden="true" />
                Light Theme
              </button>

              <button
                type="button"
                onClick={() => onToggleTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
                  theme === 'dark'
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/50 dark:text-indigo-300'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Moon className="h-4 w-4" aria-hidden="true" />
                Dark Theme
              </button>
            </div>
          </section>

          {/* Local Storage & Data Controls */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Data Storage Management
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              All data is saved automatically in your browser&apos;s Local Storage. Currently storing{' '}
              <span className="font-mono font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                {subjectCount}
              </span>{' '}
              subjects and{' '}
              <span className="font-mono font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                {recordCount}
              </span>{' '}
              attendance records.
            </p>

            <div className="mt-5 space-y-3">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-indigo-300 bg-indigo-50/50 px-4 py-2.5 text-sm font-medium text-indigo-700 transition-colors hover:bg-indigo-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 whitespace-nowrap dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300 dark:hover:bg-indigo-950/70"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset Demo Data
              </button>

              <button
                type="button"
                onClick={() => setConfirmClearOpen(true)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-300 bg-red-50/50 px-4 py-2.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 whitespace-nowrap dark:border-red-900/70 dark:bg-red-950/30 dark:text-red-300 dark:hover:bg-red-950/60"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Clear Demo & Attendance Data
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Reset Demo Data Confirmation */}
      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset Demo Data"
        message="Restore the default REVA University student profile, 5 sample subjects, and 45 realistic attendance records? Current custom changes will be replaced."
        confirmLabel="Reset Demo Data"
        destructive={false}
        onConfirm={() => {
          onResetDemoData();
          setConfirmResetOpen(false);
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />

      {/* Clear All Data Confirmation */}
      <ConfirmDialog
        open={confirmClearOpen}
        title="Clear All Attendance Data"
        message="This will permanently remove all subjects and attendance records from browser Local Storage so you can start from a blank slate. Your student profile and theme preference will remain intact."
        confirmLabel="Clear All Data"
        destructive
        onConfirm={() => {
          onClearAllData();
          setConfirmClearOpen(false);
        }}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </div>
  );
}
