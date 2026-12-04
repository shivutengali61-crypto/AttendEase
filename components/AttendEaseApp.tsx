'use client';

import React, { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  Calculator,
  CalendarCheck2,
  CalendarDays,
  CheckCircle2,
  FileBarChart2,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Plus,
  Settings,
  X,
} from 'lucide-react';
import {
  AttendanceStatus,
  StudentProfile,
  ThemeMode,
  createDemoData,
  generateId,
} from '@/lib/attendance';
import {
  getAttendEaseClientSnapshot,
  getAttendEaseServerSnapshot,
  subscribeAttendEaseStore,
  updateAttendEaseState,
} from '@/lib/storage';
import DashboardView from './DashboardView';
import SubjectsView from './SubjectsView';
import AttendanceView from './AttendanceView';
import CalculatorView from './CalculatorView';
import ReportsView from './ReportsView';
import CalendarView from './CalendarView';
import SettingsView from './SettingsView';

type ModuleId =
  | 'dashboard'
  | 'subjects'
  | 'attendance'
  | 'calculator'
  | 'reports'
  | 'calendar'
  | 'settings';

const NAV_ITEMS: Array<{
  id: ModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'subjects', label: 'Subjects', icon: BookOpen },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck2 },
  { id: 'calculator', label: 'Calculator', icon: Calculator },
  { id: 'reports', label: 'Reports', icon: FileBarChart2 },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function AttendEaseApp() {
  const state = useSyncExternalStore(
    subscribeAttendEaseStore,
    getAttendEaseClientSnapshot,
    getAttendEaseServerSnapshot
  );
  const [activeTab, setActiveTab] = useState<ModuleId>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [subjectCreateSignal, setSubjectCreateSignal] = useState(0);
  const [attendanceCreateRequest, setAttendanceCreateRequest] = useState<{
    signal: number;
    subjectId?: string;
    date?: string;
  }>({ signal: 0 });

  // Keep <html class="dark"> synchronized with theme preference
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigateTo = (tab: string) => {
    setActiveTab(tab as ModuleId);
    setMobileNavOpen(false);
  };

  const triggerMarkAttendance = (subjectId?: string, date?: string) => {
    setActiveTab('attendance');
    setMobileNavOpen(false);
    setAttendanceCreateRequest((prev) => ({
      signal: prev.signal + 1,
      subjectId,
      date,
    }));
  };

  const triggerAddSubject = () => {
    setActiveTab('subjects');
    setMobileNavOpen(false);
    setSubjectCreateSignal((prev) => prev + 1);
  };

  // Subject CRUD handlers
  const handleCreateSubject = (data: {
    name: string;
    code: string;
    faculty: string;
    semester: string;
    plannedClasses: number;
  }) => {
    const newSubject = {
      id: generateId('sub'),
      ...data,
      createdAt: new Date().toISOString(),
    };
    updateAttendEaseState((prev) => ({
      ...prev,
      subjects: [...prev.subjects, newSubject],
    }));
    showToast(`Added subject "${data.name}" (${data.code}).`);
  };

  const handleUpdateSubject = (
    id: string,
    data: {
      name: string;
      code: string;
      faculty: string;
      semester: string;
      plannedClasses: number;
    }
  ) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) => (s.id === id ? { ...s, ...data } : s)),
    }));
    showToast(`Updated subject "${data.name}".`);
  };

  const handleDeleteSubject = (id: string) => {
    const target = state.subjects.find((s) => s.id === id);
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.filter((s) => s.id !== id),
      records: prev.records.filter((r) => r.subjectId !== id),
    }));
    showToast(
      target
        ? `Deleted "${target.name}" and its associated attendance records.`
        : 'Deleted subject.'
    );
  };

  // Attendance CRUD handlers
  const handleCreateRecord = (data: {
    subjectId: string;
    date: string;
    topic: string;
    status: AttendanceStatus;
    teacher: string;
    remarks: string;
  }) => {
    const newRecord = {
      id: generateId('rec'),
      ...data,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      records: [newRecord, ...prev.records],
    }));
    showToast(`Attendance marked as ${data.status} for ${data.date}.`);
  };

  const handleUpdateRecord = (
    id: string,
    data: {
      subjectId: string;
      date: string;
      topic: string;
      status: AttendanceStatus;
      teacher: string;
      remarks: string;
    }
  ) => {
    setState((prev) => ({
      ...prev,
      records: prev.records.map((r) => (r.id === id ? { ...r, ...data } : r)),
    }));
    showToast('Attendance record updated.');
  };

  const handleDeleteRecord = (id: string) => {
    setState((prev) => ({
      ...prev,
      records: prev.records.filter((r) => r.id !== id),
    }));
    showToast('Attendance record deleted.');
  };

  // Settings handlers
  const handleUpdateProfile = (profile: StudentProfile) => {
    setState((prev) => ({ ...prev, profile }));
    showToast('Student profile saved.');
  };

  const handleToggleTheme = (theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  };

  const handleResetDemoData = () => {
    const fresh = createDemoData();
    setState((prev) => ({
      ...fresh,
      theme: prev.theme,
    }));
    showToast('Demo data restored with 5 subjects and 45 attendance records.');
  };

  const handleClearAllData = () => {
    setState((prev) => ({
      ...prev,
      subjects: [],
      records: [],
    }));
    showToast('All subjects and attendance records cleared.');
  };

  const activeNav = NAV_ITEMS.find((n) => n.id === activeTab) ?? NAV_ITEMS[0];

  const renderSidebarNav = () => (
    <div className="flex h-full flex-col">
      {/* Brand Wordmark */}
      <div className="flex h-16 items-center gap-2.5 border-b border-slate-200 px-5 dark:border-slate-800">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
        </div>
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap dark:text-slate-100">
          AttendEase
        </span>
      </div>

      {/* Navigation List */}
      <nav
        aria-label="Primary navigation"
        className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateTo(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Student Identity Footer */}
      <div className="border-t border-slate-200 p-4 dark:border-slate-800">
        <button
          type="button"
          onClick={() => navigateTo('settings')}
          className="w-full rounded-lg p-2 text-left transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:hover:bg-slate-800"
        >
          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
            {state.profile.name}
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {state.profile.university}
          </p>
          <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
            {state.profile.semester}
          </p>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Desktop Fixed Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-900">
        {renderSidebarNav()}
      </aside>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="fixed inset-0 bg-slate-950/50"
              onClick={() => setMobileNavOpen(false)}
            />
            <motion.aside
              initial={{ x: -264 }}
              animate={{ x: 0 }}
              exit={{ x: -264 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 h-full w-64 border-r border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close navigation menu"
                className="absolute right-3 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              {renderSidebarNav()}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Shell */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        {/* Top Bar Contract: Breadcrumb Left, Single Primary Action Right */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <span className="hidden font-medium text-slate-500 sm:inline dark:text-slate-400">
                AttendEase
              </span>
              <span
                className="hidden text-slate-300 sm:inline dark:text-slate-700"
                aria-hidden="true"
              >
                /
              </span>
              <span className="truncate font-semibold text-slate-900 dark:text-slate-100">
                {activeNav.label}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => triggerMarkAttendance()}
            disabled={state.subjects.length === 0}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Mark Attendance
          </button>
        </header>

        {/* Active Module Viewport */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === 'dashboard' && (
                <DashboardView
                  profile={state.profile}
                  subjects={state.subjects}
                  records={state.records}
                  onNavigate={navigateTo}
                  onQuickMarkAttendance={(sid) => triggerMarkAttendance(sid)}
                  onOpenAddSubject={triggerAddSubject}
                />
              )}

              {activeTab === 'subjects' && (
                <SubjectsView
                  subjects={state.subjects}
                  records={state.records}
                  defaultSemester={state.profile.semester}
                  openCreateSignal={subjectCreateSignal}
                  onCreateSubject={handleCreateSubject}
                  onUpdateSubject={handleUpdateSubject}
                  onDeleteSubject={handleDeleteSubject}
                  onQuickMarkAttendance={(sid) => triggerMarkAttendance(sid)}
                />
              )}

              {activeTab === 'attendance' && (
                <AttendanceView
                  subjects={state.subjects}
                  records={state.records}
                  openCreateRequest={attendanceCreateRequest}
                  onCreateRecord={handleCreateRecord}
                  onUpdateRecord={handleUpdateRecord}
                  onDeleteRecord={handleDeleteRecord}
                  onGoToSubjects={triggerAddSubject}
                />
              )}

              {activeTab === 'calculator' && (
                <CalculatorView
                  subjects={state.subjects}
                  records={state.records}
                />
              )}

              {activeTab === 'reports' && (
                <ReportsView
                  subjects={state.subjects}
                  records={state.records}
                  onExportToast={showToast}
                />
              )}

              {activeTab === 'calendar' && (
                <CalendarView
                  subjects={state.subjects}
                  records={state.records}
                  onQuickMarkForDate={(date) =>
                    triggerMarkAttendance(undefined, date)
                  }
                />
              )}

              {activeTab === 'settings' && (
                <SettingsView
                  key={`${state.profile.name}-${state.profile.university}-${state.profile.semester}`}
                  profile={state.profile}
                  theme={state.theme}
                  subjectCount={state.subjects.length}
                  recordCount={state.records.length}
                  onUpdateProfile={handleUpdateProfile}
                  onToggleTheme={handleToggleTheme}
                  onResetDemoData={handleResetDemoData}
                  onClearAllData={handleClearAllData}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Dashboard Footer */}
        <footer
          aria-label="Dashboard Footer"
          className="mt-auto border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-2.5 px-4 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <span className="font-display font-bold text-slate-900 dark:text-slate-100">
                AttendEase
              </span>
              <span
                className="text-slate-300 dark:text-slate-700"
                aria-hidden="true"
              >
                ·
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                Smart Student Attendance Management System
              </span>
              <span className="inline-flex items-center rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-xs font-medium text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300">
                v1.1.0
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              &copy; 2026 AttendEase. All rights reserved.
            </p>
          </div>
        </footer>
      </div>

      {/* Live Action Notification Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.16 }}
            className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
