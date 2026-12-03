import {
  AttendEaseState,
  DEFAULT_PROFILE,
  STORAGE_KEY,
  createDemoData,
} from './attendance';

const SERVER_SNAPSHOT: AttendEaseState = createDemoData();

let cachedRaw: string | null | undefined = undefined;
let cachedState: AttendEaseState = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function parseState(raw: string | null): AttendEaseState {
  if (!raw) {
    const demo = createDemoData();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(demo));
    } catch {
      // Ignore quota errors
    }
    return demo;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<AttendEaseState>;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !Array.isArray(parsed.subjects) ||
      !Array.isArray(parsed.records)
    ) {
      return createDemoData();
    }

    const profile = {
      name:
        typeof parsed.profile?.name === 'string' && parsed.profile.name.trim()
          ? parsed.profile.name
          : DEFAULT_PROFILE.name,
      university:
        typeof parsed.profile?.university === 'string' &&
        parsed.profile.university.trim()
          ? parsed.profile.university
          : DEFAULT_PROFILE.university,
      course:
        typeof parsed.profile?.course === 'string' &&
        parsed.profile.course.trim()
          ? parsed.profile.course
          : DEFAULT_PROFILE.course,
      semester:
        typeof parsed.profile?.semester === 'string' &&
        parsed.profile.semester.trim()
          ? parsed.profile.semester
          : DEFAULT_PROFILE.semester,
      academicYear:
        typeof parsed.profile?.academicYear === 'string' &&
        parsed.profile.academicYear.trim()
          ? parsed.profile.academicYear
          : DEFAULT_PROFILE.academicYear,
    };

    return {
      profile,
      subjects: parsed.subjects,
      records: parsed.records,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return createDemoData();
  }
}

export function getAttendEaseServerSnapshot(): AttendEaseState {
  return SERVER_SNAPSHOT;
}

export function getAttendEaseClientSnapshot(): AttendEaseState {
  if (typeof window === 'undefined') return SERVER_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw && cachedRaw !== undefined) {
      return cachedState;
    }
    cachedState = parseState(raw);
    cachedRaw = window.localStorage.getItem(STORAGE_KEY);
    return cachedState;
  } catch {
    return cachedState;
  }
}

export function subscribeAttendEaseStore(callback: () => void): () => void {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) {
      cachedRaw = undefined;
      callback();
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', onStorage);
    }
  };
}

export function updateAttendEaseState(
  updater: (prev: AttendEaseState) => AttendEaseState
): void {
  const prev = getAttendEaseClientSnapshot();
  const next = updater(prev);
  const serialized = JSON.stringify(next);
  cachedState = next;
  cachedRaw = serialized;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore storage quota issues
    }
  }
  notifyListeners();
}
