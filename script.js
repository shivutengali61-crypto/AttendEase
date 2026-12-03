/* AttendEase – Standalone ES6 JavaScript Application
   Full CRUD, Attendance Calculator, Reports + CSV Export, Calendar, Settings & Local Storage */

(() => {
  'use strict';

  const STORAGE_KEY = 'attendease_data_v1';

  const DEFAULT_PROFILE = {
    name: 'Shivakumar',
    university: 'REVA University',
    course: 'B.Tech Computer Science Engineering (AI & ML)',
    semester: 'Semester 3',
    academicYear: '2026–2027 (Second Year)',
  };

  function createDemoData() {
    return {
      profile: { ...DEFAULT_PROFILE },
      theme: 'light',
      subjects: [
        { id: 'sub-ds', name: 'Data Structures', code: 'B23CI0301', faculty: 'Dr. Ananya Kulkarni', semester: 'Semester 3', plannedClasses: 42, createdAt: '2026-09-01T09:00:00.000Z' },
        { id: 'sub-dm', name: 'Discrete Mathematics', code: 'B23CI0302', faculty: 'Prof. Rajeshwar Rao', semester: 'Semester 3', plannedClasses: 40, createdAt: '2026-09-01T09:05:00.000Z' },
        { id: 'sub-ai', name: 'Artificial Intelligence', code: 'B23CI0303', faculty: 'Dr. Meenakshi Nair', semester: 'Semester 3', plannedClasses: 44, createdAt: '2026-09-01T09:10:00.000Z' },
        { id: 'sub-dbms', name: 'Database Management Systems', code: 'B23CI0304', faculty: 'Prof. Vikram Deshmukh', semester: 'Semester 3', plannedClasses: 40, createdAt: '2026-09-01T09:15:00.000Z' },
        { id: 'sub-cn', name: 'Computer Networks', code: 'B23CI0305', faculty: 'Dr. Suresh Hegde', semester: 'Semester 3', plannedClasses: 38, createdAt: '2026-09-01T09:20:00.000Z' },
      ],
      records: [
        { id: 'rec-01', subjectId: 'sub-ds', date: '2026-09-08', topic: 'Asymptotic Complexity & Recurrences', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: 'Solved Master Theorem practice problems', createdAt: '2026-09-08T10:00:00.000Z' },
        { id: 'rec-02', subjectId: 'sub-ds', date: '2026-09-15', topic: 'Singly & Doubly Linked Lists', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: 'Lab implementation completed', createdAt: '2026-09-15T10:00:00.000Z' },
        { id: 'rec-03', subjectId: 'sub-ds', date: '2026-09-24', topic: 'Stacks, Queues & Expression Evaluation', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: '', createdAt: '2026-09-24T10:00:00.000Z' },
        { id: 'rec-04', subjectId: 'sub-ds', date: '2026-10-06', topic: 'Binary Search Trees & Traversals', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: '', createdAt: '2026-10-06T10:00:00.000Z' },
        { id: 'rec-05', subjectId: 'sub-ds', date: '2026-10-14', topic: 'AVL Tree Rotations', status: 'Absent', teacher: 'Dr. Ananya Kulkarni', remarks: 'Inter-college hackathon', createdAt: '2026-10-14T10:00:00.000Z' },
        { id: 'rec-06', subjectId: 'sub-ds', date: '2026-10-22', topic: 'Priority Queues & Binary Heaps', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: '', createdAt: '2026-10-22T10:00:00.000Z' },
        { id: 'rec-07', subjectId: 'sub-ds', date: '2026-11-05', topic: 'Hash Tables & Collision Resolution', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: '', createdAt: '2026-11-05T10:00:00.000Z' },
        { id: 'rec-08', subjectId: 'sub-ds', date: '2026-11-17', topic: 'Graph Representations: BFS & DFS', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: 'Quiz 2 conducted', createdAt: '2026-11-17T10:00:00.000Z' },
        { id: 'rec-09', subjectId: 'sub-ds', date: '2026-11-26', topic: 'Shortest Path Algorithms (Dijkstra)', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: '', createdAt: '2026-11-26T10:00:00.000Z' },
        { id: 'rec-10', subjectId: 'sub-ds', date: '2026-12-02', topic: 'Minimum Spanning Trees: Prim & Kruskal', status: 'Present', teacher: 'Dr. Ananya Kulkarni', remarks: 'Revision sheet distributed', createdAt: '2026-12-02T10:00:00.000Z' },

        { id: 'rec-11', subjectId: 'sub-dm', date: '2026-09-10', topic: 'Propositional Logic & Equivalences', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: '', createdAt: '2026-09-10T11:00:00.000Z' },
        { id: 'rec-12', subjectId: 'sub-dm', date: '2026-09-18', topic: 'Predicates, Quantifiers & Proofs', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: 'Submitted Assignment 1', createdAt: '2026-09-18T11:00:00.000Z' },
        { id: 'rec-13', subjectId: 'sub-dm', date: '2026-10-01', topic: 'Set Theory, Relations & Hasse Diagrams', status: 'Absent', teacher: 'Prof. Rajeshwar Rao', remarks: 'Medical leave', createdAt: '2026-10-01T11:00:00.000Z' },
        { id: 'rec-14', subjectId: 'sub-dm', date: '2026-10-12', topic: 'Pigeonhole Principle & Permutations', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: '', createdAt: '2026-10-12T11:00:00.000Z' },
        { id: 'rec-15', subjectId: 'sub-dm', date: '2026-10-27', topic: 'Recurrence Relations & Generating Functions', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: '', createdAt: '2026-10-27T11:00:00.000Z' },
        { id: 'rec-16', subjectId: 'sub-dm', date: '2026-11-06', topic: 'Graph Isomorphism & Planar Graphs', status: 'Absent', teacher: 'Prof. Rajeshwar Rao', remarks: 'Missed morning lecture', createdAt: '2026-11-06T11:00:00.000Z' },
        { id: 'rec-17', subjectId: 'sub-dm', date: '2026-11-18', topic: 'Eulerian & Hamiltonian Paths', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: '', createdAt: '2026-11-18T11:00:00.000Z' },
        { id: 'rec-18', subjectId: 'sub-dm', date: '2026-11-27', topic: 'Group Theory & Cosets', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: '', createdAt: '2026-11-27T11:00:00.000Z' },
        { id: 'rec-19', subjectId: 'sub-dm', date: '2026-12-01', topic: 'Boolean Algebra & Lattices', status: 'Present', teacher: 'Prof. Rajeshwar Rao', remarks: '', createdAt: '2026-12-01T11:00:00.000Z' },

        { id: 'rec-20', subjectId: 'sub-ai', date: '2026-09-11', topic: 'Intelligent Agents & PEAS Framework', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: '', createdAt: '2026-09-11T14:00:00.000Z' },
        { id: 'rec-21', subjectId: 'sub-ai', date: '2026-09-22', topic: 'Uninformed Search: UCS & Iterative Deepening', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: '', createdAt: '2026-09-22T14:00:00.000Z' },
        { id: 'rec-22', subjectId: 'sub-ai', date: '2026-10-05', topic: 'Heuristic Search & A* Admissibility', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: '8-puzzle heuristic lab', createdAt: '2026-10-05T14:00:00.000Z' },
        { id: 'rec-23', subjectId: 'sub-ai', date: '2026-10-16', topic: 'Adversarial Search & Alpha-Beta Pruning', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: '', createdAt: '2026-10-16T14:00:00.000Z' },
        { id: 'rec-24', subjectId: 'sub-ai', date: '2026-10-29', topic: 'Constraint Satisfaction Problems (CSP)', status: 'Absent', teacher: 'Dr. Meenakshi Nair', remarks: 'Reviewed slides from LMS', createdAt: '2026-10-29T14:00:00.000Z' },
        { id: 'rec-25', subjectId: 'sub-ai', date: '2026-11-10', topic: 'First-Order Logic & Resolution', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: '', createdAt: '2026-11-10T14:00:00.000Z' },
        { id: 'rec-26', subjectId: 'sub-ai', date: '2026-11-19', topic: 'Bayesian Networks & Exact Inference', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: '', createdAt: '2026-11-19T14:00:00.000Z' },
        { id: 'rec-27', subjectId: 'sub-ai', date: '2026-11-28', topic: 'Markov Decision Processes & Value Iteration', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: '', createdAt: '2026-11-28T14:00:00.000Z' },
        { id: 'rec-28', subjectId: 'sub-ai', date: '2026-12-03', topic: 'Reinforcement Learning Fundamentals', status: 'Present', teacher: 'Dr. Meenakshi Nair', remarks: 'Q-learning walkthrough', createdAt: '2026-12-03T14:00:00.000Z' },

        { id: 'rec-29', subjectId: 'sub-dbms', date: '2026-09-09', topic: 'ER Modeling & Extended ER Diagrams', status: 'Present', teacher: 'Prof. Vikram Deshmukh', remarks: '', createdAt: '2026-09-09T12:00:00.000Z' },
        { id: 'rec-30', subjectId: 'sub-dbms', date: '2026-09-21', topic: 'Relational Algebra & Tuple Calculus', status: 'Present', teacher: 'Prof. Vikram Deshmukh', remarks: '', createdAt: '2026-09-21T12:00:00.000Z' },
        { id: 'rec-31', subjectId: 'sub-dbms', date: '2026-10-03', topic: 'SQL Joins, Views & Subqueries', status: 'Absent', teacher: 'Prof. Vikram Deshmukh', remarks: 'Family travel', createdAt: '2026-10-03T12:00:00.000Z' },
        { id: 'rec-32', subjectId: 'sub-dbms', date: '2026-10-15', topic: 'Functional Dependencies & 3NF / BCNF', status: 'Present', teacher: 'Prof. Vikram Deshmukh', remarks: '', createdAt: '2026-10-15T12:00:00.000Z' },
        { id: 'rec-33', subjectId: 'sub-dbms', date: '2026-10-28', topic: 'B+ Tree Indexing & Hashing', status: 'Absent', teacher: 'Prof. Vikram Deshmukh', remarks: 'Missed afternoon session', createdAt: '2026-10-28T12:00:00.000Z' },
        { id: 'rec-34', subjectId: 'sub-dbms', date: '2026-11-09', topic: 'Query Optimization & Cost Estimation', status: 'Present', teacher: 'Prof. Vikram Deshmukh', remarks: '', createdAt: '2026-11-09T12:00:00.000Z' },
        { id: 'rec-35', subjectId: 'sub-dbms', date: '2026-11-20', topic: 'ACID Properties & Serializability', status: 'Absent', teacher: 'Prof. Vikram Deshmukh', remarks: 'Sick leave', createdAt: '2026-11-20T12:00:00.000Z' },
        { id: 'rec-36', subjectId: 'sub-dbms', date: '2026-11-30', topic: 'Two-Phase Locking & Deadlock Handling', status: 'Present', teacher: 'Prof. Vikram Deshmukh', remarks: '', createdAt: '2026-11-30T12:00:00.000Z' },
        { id: 'rec-37', subjectId: 'sub-dbms', date: '2026-12-03', topic: 'ARIES Recovery & Write-Ahead Logging', status: 'Present', teacher: 'Prof. Vikram Deshmukh', remarks: '', createdAt: '2026-12-03T12:00:00.000Z' },

        { id: 'rec-38', subjectId: 'sub-cn', date: '2026-09-14', topic: 'OSI Model & TCP/IP Protocol Suite', status: 'Present', teacher: 'Dr. Suresh Hegde', remarks: '', createdAt: '2026-09-14T15:00:00.000Z' },
        { id: 'rec-39', subjectId: 'sub-cn', date: '2026-09-28', topic: 'Data Link Layer: Framing & CRC', status: 'Absent', teacher: 'Dr. Suresh Hegde', remarks: 'Bus delay', createdAt: '2026-09-28T15:00:00.000Z' },
        { id: 'rec-40', subjectId: 'sub-cn', date: '2026-10-08', topic: 'CSMA/CD, Ethernet & Switching', status: 'Present', teacher: 'Dr. Suresh Hegde', remarks: 'Wireshark lab', createdAt: '2026-10-08T15:00:00.000Z' },
        { id: 'rec-41', subjectId: 'sub-cn', date: '2026-10-20', topic: 'IPv4 Addressing, Subnetting & CIDR', status: 'Present', teacher: 'Dr. Suresh Hegde', remarks: '', createdAt: '2026-10-20T15:00:00.000Z' },
        { id: 'rec-42', subjectId: 'sub-cn', date: '2026-11-04', topic: 'Distance Vector & Link State Routing', status: 'Absent', teacher: 'Dr. Suresh Hegde', remarks: 'Club seminar clash', createdAt: '2026-11-04T15:00:00.000Z' },
        { id: 'rec-43', subjectId: 'sub-cn', date: '2026-11-16', topic: 'TCP Congestion Control & Flow Control', status: 'Present', teacher: 'Dr. Suresh Hegde', remarks: '', createdAt: '2026-11-16T15:00:00.000Z' },
        { id: 'rec-44', subjectId: 'sub-cn', date: '2026-11-25', topic: 'DNS, HTTP/2 & TLS Handshake', status: 'Absent', teacher: 'Dr. Suresh Hegde', remarks: 'Medical appointment', createdAt: '2026-11-25T15:00:00.000Z' },
        { id: 'rec-45', subjectId: 'sub-cn', date: '2026-12-02', topic: 'Socket Programming & Application Security', status: 'Present', teacher: 'Dr. Suresh Hegde', remarks: 'TCP echo client lab', createdAt: '2026-12-02T15:00:00.000Z' },
      ],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const demo = createDemoData();
        saveState(demo);
        return demo;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.subjects) || !Array.isArray(parsed.records)) {
        const demo = createDemoData();
        saveState(demo);
        return demo;
      }
      return {
        profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
        subjects: parsed.subjects,
        records: parsed.records,
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
      };
    } catch {
      return createDemoData();
    }
  }

  function saveState(nextState) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // Ignore storage quota issues safely
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function calcPercentage(present, conducted) {
    return conducted <= 0 ? 0 : Number(((present / conducted) * 100).toFixed(1));
  }

  function calcTier(present, conducted) {
    if (conducted <= 0) return 'No Classes';
    const pct = (present / conducted) * 100;
    if (pct >= 85) return 'Good';
    if (pct >= 75) return 'Satisfactory';
    return 'Low Attendance Warning';
  }

  function calcClassesNeededFor75(present, conducted) {
    if (conducted <= 0) return 0;
    const needed = 3 * conducted - 4 * present;
    return needed > 0 ? needed : 0;
  }

  function calcSafeSkipMargin(present, conducted) {
    if (conducted <= 0) return 0;
    const num = 4 * present - 3 * conducted;
    return num < 0 ? 0 : Math.floor(num / 3);
  }

  function computeMetrics(records) {
    const conducted = records.length;
    const present = records.filter((r) => r.status === 'Present').length;
    const absent = conducted - present;
    return {
      present,
      absent,
      conducted,
      percentage: calcPercentage(present, conducted),
      tier: calcTier(present, conducted),
      classesNeeded: calcClassesNeededFor75(present, conducted),
      safeMargin: calcSafeSkipMargin(present, conducted),
    };
  }

  function tierClass(tier) {
    if (tier === 'Good') return 'text-good';
    if (tier === 'Satisfactory') return 'text-satisfactory';
    if (tier === 'Low Attendance Warning') return 'text-warning';
    return 'text-muted';
  }

  function fillClass(tier) {
    if (tier === 'Good') return 'fill-good';
    if (tier === 'Satisfactory') return 'fill-satisfactory';
    return 'fill-warning';
  }

  function formatDate(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  function getTodayIso() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }

  function genId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  // Application State
  let state = loadState();
  let activeModule = 'dashboard';
  const ui = {
    subjectSearch: '',
    attendanceSearch: '',
    attendanceSubject: 'All',
    attendanceStatus: 'All',
    calcScope: 'overall',
    calcPresent: 3,
    calcAbsent: 0,
    reportMode: 'monthly',
    reportFrom: '',
    reportTo: '',
    reportSubject: 'All',
    reportSearch: '',
    reportSort: 'date-desc',
    calYear: 2026,
    calMonth: 11,
    calSelected: '2026-12-03',
  };

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3400);
  }

  function syncThemeAndSidebar() {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    document.getElementById('sidebar-student-name').textContent = state.profile.name;
    document.getElementById('sidebar-university').textContent = state.profile.university;
    document.getElementById('sidebar-semester').textContent = state.profile.semester;
    document.getElementById('topbar-mark-btn').disabled = state.subjects.length === 0;
  }

  function openModal(title, subtitle, bodyHtml) {
    document.getElementById('modal-heading').textContent = title;
    document.getElementById('modal-subtitle').textContent = subtitle || '';
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal-overlay').hidden = false;
  }

  function closeModal() {
    document.getElementById('modal-overlay').hidden = true;
  }

  function openConfirm(title, message, confirmLabel, isDanger, onConfirm) {
    openModal(
      title,
      '',
      `<p style="font-size:14px;color:var(--text-secondary);margin-bottom:20px;">${escapeHtml(message)}</p>
       <div class="form-actions">
         <button type="button" class="btn btn-secondary" id="confirm-cancel">Cancel</button>
         <button type="button" class="btn ${isDanger ? 'btn-danger' : 'btn-primary'}" id="confirm-ok">${escapeHtml(confirmLabel)}</button>
       </div>`
    );
    document.getElementById('confirm-cancel').onclick = closeModal;
    document.getElementById('confirm-ok').onclick = () => {
      closeModal();
      onConfirm();
    };
  }

  function openSubjectModal(editing) {
    const isEdit = Boolean(editing);
    openModal(
      isEdit ? 'Edit Subject' : 'Add New Subject',
      'Enter subject metadata and planned semester class count.',
      `<form id="subject-form" novalidate>
        <div id="subject-form-error" class="form-error" hidden></div>
        <div class="form-field">
          <label for="sf-name">Subject Name</label>
          <input id="sf-name" class="input" required value="${escapeHtml(editing?.name || '')}" placeholder="e.g., Operating Systems" />
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label for="sf-code">Subject Code</label>
            <input id="sf-code" class="input mono" required value="${escapeHtml(editing?.code || '')}" placeholder="e.g., B23CI0306" />
          </div>
          <div class="form-field">
            <label for="sf-planned">Total Planned Classes</label>
            <input id="sf-planned" type="number" min="1" max="300" class="input mono" required value="${editing ? editing.plannedClasses : 40}" />
          </div>
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label for="sf-faculty">Faculty Name</label>
            <input id="sf-faculty" class="input" required value="${escapeHtml(editing?.faculty || '')}" placeholder="e.g., Dr. Kavitha Sharma" />
          </div>
          <div class="form-field">
            <label for="sf-sem">Semester</label>
            <input id="sf-sem" class="input" required value="${escapeHtml(editing?.semester || state.profile.semester)}" />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="sf-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'Save Changes' : 'Create Subject'}</button>
        </div>
      </form>`
    );

    document.getElementById('sf-cancel').onclick = closeModal;
    document.getElementById('subject-form').onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById('sf-name').value.trim();
      const code = document.getElementById('sf-code').value.trim().toUpperCase();
      const faculty = document.getElementById('sf-faculty').value.trim();
      const semester = document.getElementById('sf-sem').value.trim();
      const plannedClasses = Number(document.getElementById('sf-planned').value);
      const errBox = document.getElementById('subject-form-error');

      if (!name || !code || !faculty || !semester || !Number.isFinite(plannedClasses) || plannedClasses < 1 || plannedClasses > 300) {
        errBox.textContent = 'Please fill all fields with a valid planned class count (1–300).';
        errBox.hidden = false;
        return;
      }

      const duplicate = state.subjects.some(
        (s) => s.code.toLowerCase() === code.toLowerCase() && s.id !== editing?.id
      );
      if (duplicate) {
        errBox.textContent = `A subject with code "${code}" already exists.`;
        errBox.hidden = false;
        return;
      }

      if (isEdit) {
        state.subjects = state.subjects.map((s) =>
          s.id === editing.id ? { ...s, name, code, faculty, semester, plannedClasses: Math.round(plannedClasses) } : s
        );
        showToast(`Updated "${name}".`);
      } else {
        state.subjects.push({
          id: genId('sub'),
          name,
          code,
          faculty,
          semester,
          plannedClasses: Math.round(plannedClasses),
          createdAt: new Date().toISOString(),
        });
        showToast(`Added subject "${name}".`);
      }

      saveState(state);
      closeModal();
      render();
    };
  }

  function openAttendanceModal(editing, presetSubjectId, presetDate) {
    if (state.subjects.length === 0) {
      showToast('Please add at least one subject first.');
      return;
    }
    const isEdit = Boolean(editing);
    const defaultSubj = state.subjects.find((s) => s.id === (editing?.subjectId || presetSubjectId)) || state.subjects[0];
    const optionsHtml = state.subjects
      .map(
        (s) =>
          `<option value="${escapeHtml(s.id)}" ${s.id === defaultSubj.id ? 'selected' : ''}>${escapeHtml(s.name)} (${escapeHtml(s.code)})</option>`
      )
      .join('');

    openModal(
      isEdit ? 'Edit Attendance Record' : 'Mark Attendance',
      'Duplicate entries for the same subject and date are prevented automatically.',
      `<form id="attendance-form" novalidate>
        <div id="att-form-error" class="form-error" hidden></div>
        <div class="form-grid">
          <div class="form-field">
            <label for="af-subject">Subject</label>
            <select id="af-subject" class="select">${optionsHtml}</select>
          </div>
          <div class="form-field">
            <label for="af-date">Attendance Date</label>
            <input id="af-date" type="date" class="input mono" required value="${escapeHtml(editing?.date || presetDate || getTodayIso())}" />
          </div>
        </div>
        <div class="form-field">
          <label for="af-topic">Class / Topic Description</label>
          <input id="af-topic" class="input" required value="${escapeHtml(editing?.topic || '')}" placeholder="e.g., Dynamic Programming" />
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label for="af-status">Status</label>
            <select id="af-status" class="select">
              <option value="Present" ${(editing?.status || 'Present') === 'Present' ? 'selected' : ''}>Present</option>
              <option value="Absent" ${editing?.status === 'Absent' ? 'selected' : ''}>Absent</option>
            </select>
          </div>
          <div class="form-field">
            <label for="af-teacher">Teacher Name</label>
            <input id="af-teacher" class="input" required value="${escapeHtml(editing?.teacher || defaultSubj.faculty)}" />
          </div>
        </div>
        <div class="form-field">
          <label for="af-remarks">Remarks (optional)</label>
          <textarea id="af-remarks" rows="2" class="textarea" placeholder="Notes or reason for absence...">${escapeHtml(editing?.remarks || '')}</textarea>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="af-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary">${isEdit ? 'Update Record' : 'Save Attendance'}</button>
        </div>
      </form>`
    );

    document.getElementById('af-cancel').onclick = closeModal;
    document.getElementById('af-subject').onchange = (e) => {
      if (!isEdit) {
        const chosen = state.subjects.find((s) => s.id === e.target.value);
        if (chosen) document.getElementById('af-teacher').value = chosen.faculty;
      }
    };

    document.getElementById('attendance-form').onsubmit = (e) => {
      e.preventDefault();
      const subjectId = document.getElementById('af-subject').value;
      const date = document.getElementById('af-date').value;
      const topic = document.getElementById('af-topic').value.trim();
      const status = document.getElementById('af-status').value;
      const teacher = document.getElementById('af-teacher').value.trim();
      const remarks = document.getElementById('af-remarks').value.trim();
      const errBox = document.getElementById('att-form-error');

      if (!subjectId || !date || !topic || !teacher) {
        errBox.textContent = 'Subject, date, topic description, and teacher name are required.';
        errBox.hidden = false;
        return;
      }

      const duplicate = state.records.some(
        (r) => r.subjectId === subjectId && r.date === date && r.id !== editing?.id
      );
      if (duplicate) {
        errBox.textContent = 'An attendance record already exists for this subject on the selected date.';
        errBox.hidden = false;
        return;
      }

      if (isEdit) {
        state.records = state.records.map((r) =>
          r.id === editing.id ? { ...r, subjectId, date, topic, status, teacher, remarks } : r
        );
        showToast('Attendance record updated.');
      } else {
        state.records.unshift({
          id: genId('rec'),
          subjectId,
          date,
          topic,
          status,
          teacher,
          remarks,
          createdAt: new Date().toISOString(),
        });
        showToast(`Marked ${status} for ${date}.`);
      }

      saveState(state);
      closeModal();
      render();
    };
  }

  function renderDashboard(root) {
    const overall = computeMetrics(state.records);
    const subjMap = new Map(state.subjects.map((s) => [s.id, s]));
    const summaries = state.subjects.map((subject) => ({
      subject,
      ...computeMetrics(state.records.filter((r) => r.subjectId === subject.id)),
    }));
    const lowSubjects = summaries.filter((s) => s.conducted > 0 && s.tier === 'Low Attendance Warning');

    // Monthly Overview
    const monthBuckets = new Map();
    state.records.forEach((r) => {
      const key = r.date.slice(0, 7);
      const cur = monthBuckets.get(key) || { present: 0, absent: 0 };
      if (r.status === 'Present') cur.present += 1;
      else cur.absent += 1;
      monthBuckets.set(key, cur);
    });
    const months = Array.from(monthBuckets.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, c]) => {
        const [y, m] = key.split('-').map(Number);
        const label = new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        return { key, label, ...c, conducted: c.present + c.absent, pct: calcPercentage(c.present, c.present + c.absent) };
      });
    const maxMonth = Math.max(1, ...months.map((m) => m.conducted));
    const recent = [...state.records].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7);

    root.innerHTML = `
      <section class="page-header">
        <div>
          <h1 class="page-title">Academic Attendance Overview</h1>
          <p class="page-subtitle">${escapeHtml(state.profile.name)} · ${escapeHtml(state.profile.university)} · ${escapeHtml(state.profile.course)} · ${escapeHtml(state.profile.semester)}</p>
        </div>
        <div class="${tierClass(overall.tier)}" style="font-size:13px;">${escapeHtml(overall.tier)} · Target 75%</div>
      </section>

      <section class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Total Subjects</div><div class="kpi-value">${state.subjects.length}</div><div class="kpi-sub">Enrolled this term</div></div>
        <div class="kpi-card"><div class="kpi-label">Classes Conducted</div><div class="kpi-value">${overall.conducted}</div><div class="kpi-sub">Recorded sessions</div></div>
        <div class="kpi-card"><div class="kpi-label">Classes Attended</div><div class="kpi-value text-good">${overall.present}</div><div class="kpi-sub">Marked present</div></div>
        <div class="kpi-card"><div class="kpi-label">Classes Missed</div><div class="kpi-value text-warning">${overall.absent}</div><div class="kpi-sub">Marked absent</div></div>
        <div class="kpi-card highlight"><div class="kpi-label">Overall Attendance</div><div class="kpi-value" style="color:var(--accent)">${overall.percentage.toFixed(1)}%</div><div class="kpi-sub">${overall.classesNeeded > 0 ? `Attend ${overall.classesNeeded} more for 75%` : `Eligible · ${overall.safeMargin} class buffer`}</div></div>
      </section>

      ${lowSubjects.length > 0 ? `
        <section class="warning-panel">
          <div class="toolbar">
            <strong class="text-warning" style="font-size:14px;">Low Attendance Warnings (${lowSubjects.length} subjects below 75%)</strong>
            <button type="button" class="btn-link" data-nav="calculator">Open Calculator</button>
          </div>
          ${lowSubjects.map((item) => `
            <div class="warning-row">
              <div>
                <strong>${escapeHtml(item.subject.name)}</strong> <span class="mono text-muted" style="font-size:12px;">(${escapeHtml(item.subject.code)})</span>
                <div class="text-warning" style="font-size:12.5px;font-weight:500;">Currently ${item.percentage.toFixed(1)}% (${item.present}/${item.conducted}) · Attend ${item.classesNeeded} consecutive classes to reach 75%</div>
              </div>
              <button type="button" class="btn btn-secondary" data-quick-mark="${escapeHtml(item.subject.id)}">Log Session</button>
            </div>
          `).join('')}
        </section>
      ` : ''}

      <div class="grid-2">
        <section class="panel panel-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--border-color);">
            <div><h2 class="panel-title">Subject-Wise Attendance Progress</h2><p class="panel-desc">Live metrics calculated from logged sessions</p></div>
            <button type="button" class="btn-link" data-nav="subjects">Manage Subjects</button>
          </div>
          ${summaries.length === 0 ? `<div class="empty-state" style="margin-top:16px;"><p>No subjects enrolled yet.</p></div>` : summaries.map((s) => `
            <div style="padding:14px 0;border-bottom:1px solid var(--border-color);">
              <div style="display:flex;justify-content:space-between;gap:12px;align-items:baseline;">
                <div><strong>${escapeHtml(s.subject.name)}</strong><div style="font-size:12px;color:var(--text-muted);">${escapeHtml(s.subject.code)} · ${escapeHtml(s.subject.faculty)}</div></div>
                <div class="mono" style="font-size:13px;">${s.present}/${s.conducted} &nbsp;<strong>${s.percentage.toFixed(1)}%</strong></div>
              </div>
              <div class="progress-track" style="margin:8px 0;"><div class="progress-fill ${fillClass(s.tier)}" style="width:${s.percentage}%"></div></div>
              <div style="display:flex;justify-content:space-between;font-size:12px;">
                <span class="${tierClass(s.tier)}">${escapeHtml(s.tier)}</span>
                <span class="text-muted">${s.classesNeeded > 0 ? `Need +${s.classesNeeded} consecutive for 75%` : `Can miss ${s.safeMargin} safely`}</span>
              </div>
            </div>
          `).join('')}
        </section>

        <section class="panel panel-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--border-color);">
            <div><h2 class="panel-title">Monthly Attendance Overview</h2><p class="panel-desc">Present vs. absent classes per month</p></div>
            <button type="button" class="btn-link" data-nav="reports">Full Reports</button>
          </div>
          ${months.length === 0 ? `<div class="empty-state" style="margin-top:16px;"><p>No attendance records yet.</p></div>` : `
            <div class="chart-bars">
              ${months.map((m) => `
                <div class="chart-col">
                  <span class="mono" style="font-size:12px;font-weight:600;">${m.pct.toFixed(0)}%</span>
                  <div class="chart-pair">
                    <div class="bar-present" title="${m.present} Present" style="height:${Math.max(8, Math.round((m.present / maxMonth) * 120))}px;"></div>
                    <div class="bar-absent" title="${m.absent} Absent" style="height:${m.absent > 0 ? Math.max(8, Math.round((m.absent / maxMonth) * 120)) : 0}px;"></div>
                  </div>
                  <span style="font-size:12px;color:var(--text-muted);">${escapeHtml(m.label.split(' ')[0])}</span>
                </div>
              `).join('')}
            </div>
            <div style="margin-top:14px;">
              ${months.map((m) => `
                <div style="display:flex;justify-content:space-between;padding:7px 0;font-size:12.5px;border-bottom:1px solid var(--border-color);">
                  <span>${escapeHtml(m.label)}</span>
                  <span class="mono"><span class="text-good">${m.present}P</span> / <span class="text-warning">${m.absent}A</span> &nbsp;<strong>${m.pct.toFixed(1)}%</strong></span>
                </div>
              `).join('')}
            </div>
          `}
        </section>
      </div>

      <section class="panel">
        <div class="panel-head">
          <div><h2 class="panel-title">Recent Attendance Records</h2><p class="panel-desc">Latest recorded lectures and labs</p></div>
          <button type="button" class="btn-link" data-nav="attendance">View All Records</button>
        </div>
        ${recent.length === 0 ? `<div class="panel-pad"><p class="text-muted">No attendance records logged yet.</p></div>` : `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Subject</th><th>Topic</th><th>Teacher</th><th class="text-right">Status</th></tr></thead>
              <tbody>
                ${recent.map((r) => {
                  const subj = subjMap.get(r.subjectId);
                  return `<tr>
                    <td class="mono">${formatDate(r.date)}</td>
                    <td><strong>${escapeHtml(subj?.name || 'Unknown')}</strong><div class="mono text-muted" style="font-size:12px;">${escapeHtml(subj?.code || '—')}</div></td>
                    <td>${escapeHtml(r.topic)}</td>
                    <td>${escapeHtml(r.teacher)}</td>
                    <td class="text-right"><span class="${r.status === 'Present' ? 'text-good' : 'text-warning'}">${r.status}</span></td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `;

    root.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.onclick = () => switchModule(btn.dataset.nav);
    });
    root.querySelectorAll('[data-quick-mark]').forEach((btn) => {
      btn.onclick = () => openAttendanceModal(null, btn.dataset.quickMark);
    });
  }

  function renderSubjects(root) {
    const q = ui.subjectSearch.trim().toLowerCase();
    const list = state.subjects
      .map((subject) => ({ subject, ...computeMetrics(state.records.filter((r) => r.subjectId === subject.id)) }))
      .filter((s) => !q || s.subject.name.toLowerCase().includes(q) || s.subject.code.toLowerCase().includes(q) || s.subject.faculty.toLowerCase().includes(q));

    root.innerHTML = `
      <section class="page-header">
        <div><h1 class="page-title">Subject Management</h1><p class="page-subtitle">Add, inspect, edit, or delete enrolled courses.</p></div>
        <button type="button" id="add-subject-btn" class="btn btn-primary">+ Add Subject</button>
      </section>
      <div class="toolbar">
        <input id="subj-search" type="search" class="input" style="max-width:320px;" placeholder="Search name, code, faculty..." value="${escapeHtml(ui.subjectSearch)}" />
        <span class="mono text-muted" style="font-size:12.5px;">${list.length} of ${state.subjects.length} subjects</span>
      </div>
      ${list.length === 0 ? `<div class="empty-state"><h3>No subjects found</h3><p class="text-muted" style="margin-top:6px;">Add a subject to begin tracking attendance.</p></div>` : `
        <section class="panel"><div class="table-wrap"><table>
          <thead><tr><th>Subject</th><th>Faculty</th><th>Semester</th><th class="text-right">Planned</th><th class="text-right">Attended</th><th class="text-right">%</th><th>Status</th><th class="text-right">Actions</th></tr></thead>
          <tbody>
            ${list.map((s) => `<tr>
              <td><strong>${escapeHtml(s.subject.name)}</strong><div class="mono text-muted" style="font-size:12px;">${escapeHtml(s.subject.code)}</div></td>
              <td>${escapeHtml(s.subject.faculty)}</td>
              <td>${escapeHtml(s.subject.semester)}</td>
              <td class="text-right mono">${s.subject.plannedClasses}</td>
              <td class="text-right mono">${s.present}/${s.conducted}</td>
              <td class="text-right mono"><strong>${s.percentage.toFixed(1)}%</strong></td>
              <td><span class="${tierClass(s.tier)}">${escapeHtml(s.tier)}</span></td>
              <td class="text-right" style="white-space:nowrap;">
                <button type="button" class="btn btn-secondary" style="padding:5px 10px;font-size:12px;" data-edit-subj="${s.subject.id}">Edit</button>
                <button type="button" class="btn btn-secondary" style="padding:5px 10px;font-size:12px;color:var(--red);" data-del-subj="${s.subject.id}">Delete</button>
              </td>
            </tr>`).join('')}
          </tbody>
        </table></div></section>
      `}
    `;

    document.getElementById('add-subject-btn').onclick = () => openSubjectModal(null);
    document.getElementById('subj-search').oninput = (e) => {
      ui.subjectSearch = e.target.value;
      renderSubjects(root);
    };
    root.querySelectorAll('[data-edit-subj]').forEach((btn) => {
      btn.onclick = () => openSubjectModal(state.subjects.find((s) => s.id === btn.dataset.editSubj));
    });
    root.querySelectorAll('[data-del-subj]').forEach((btn) => {
      btn.onclick = () => {
        const target = state.subjects.find((s) => s.id === btn.dataset.delSubj);
        const linked = state.records.filter((r) => r.subjectId === target.id).length;
        openConfirm(
          'Delete Subject',
          `Delete "${target.name}" (${target.code})? ${linked} associated attendance records will also be removed.`,
          'Delete Subject',
          true,
          () => {
            state.subjects = state.subjects.filter((s) => s.id !== target.id);
            state.records = state.records.filter((r) => r.subjectId !== target.id);
            saveState(state);
            showToast(`Deleted "${target.name}".`);
            render();
          }
        );
      };
    });
  }

  function renderAttendance(root) {
    const subjMap = new Map(state.subjects.map((s) => [s.id, s]));
    const q = ui.attendanceSearch.trim().toLowerCase();
    const list = [...state.records]
      .filter((r) => {
        if (ui.attendanceSubject !== 'All' && r.subjectId !== ui.attendanceSubject) return false;
        if (ui.attendanceStatus !== 'All' && r.status !== ui.attendanceStatus) return false;
        if (!q) return true;
        const s = subjMap.get(r.subjectId);
        return r.topic.toLowerCase().includes(q) || r.teacher.toLowerCase().includes(q) || r.remarks.toLowerCase().includes(q) || (s && s.name.toLowerCase().includes(q));
      })
      .sort((a, b) => b.date.localeCompare(a.date));

    root.innerHTML = `
      <section class="page-header">
        <div><h1 class="page-title">Attendance Records</h1><p class="page-subtitle">Create, inspect, edit, or delete individual class records.</p></div>
        <button type="button" id="add-att-btn" class="btn btn-primary" ${state.subjects.length === 0 ? 'disabled' : ''}>+ Add Attendance</button>
      </section>
      <div class="toolbar">
        <div class="toolbar-group">
          <input id="att-search" type="search" class="input" style="width:230px;" placeholder="Search topic, teacher..." value="${escapeHtml(ui.attendanceSearch)}" />
          <select id="att-subj-filter" class="select" style="width:200px;">
            <option value="All">All Subjects</option>
            ${state.subjects.map((s) => `<option value="${s.id}" ${ui.attendanceSubject === s.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="segmented">
          ${['All', 'Present', 'Absent'].map((st) => `<button type="button" class="seg-btn ${ui.attendanceStatus === st ? 'active' : ''}" data-st="${st}">${st}</button>`).join('')}
        </div>
      </div>
      ${list.length === 0 ? `<div class="empty-state"><h3>No matching attendance records</h3><p class="text-muted" style="margin-top:6px;">Adjust filters or add a new attendance entry.</p></div>` : `
        <section class="panel"><div class="table-wrap"><table>
          <thead><tr><th>Date</th><th>Subject</th><th>Topic</th><th>Status</th><th>Teacher</th><th>Remarks</th><th class="text-right">Actions</th></tr></thead>
          <tbody>
            ${list.map((r) => {
              const s = subjMap.get(r.subjectId);
              return `<tr>
                <td class="mono">${formatDate(r.date)}</td>
                <td><strong>${escapeHtml(s?.name || 'Unknown')}</strong><div class="mono text-muted" style="font-size:12px;">${escapeHtml(s?.code || '—')}</div></td>
                <td>${escapeHtml(r.topic)}</td>
                <td><span class="${r.status === 'Present' ? 'text-good' : 'text-warning'}">${r.status}</span></td>
                <td>${escapeHtml(r.teacher)}</td>
                <td class="text-muted" style="font-size:12.5px;">${escapeHtml(r.remarks || '—')}</td>
                <td class="text-right" style="white-space:nowrap;">
                  <button type="button" class="btn btn-secondary" style="padding:5px 10px;font-size:12px;" data-edit-rec="${r.id}">Edit</button>
                  <button type="button" class="btn btn-secondary" style="padding:5px 10px;font-size:12px;color:var(--red);" data-del-rec="${r.id}">Delete</button>
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table></div></section>
      `}
    `;

    document.getElementById('add-att-btn').onclick = () => openAttendanceModal(null);
    document.getElementById('att-search').oninput = (e) => {
      ui.attendanceSearch = e.target.value;
      renderAttendance(root);
    };
    document.getElementById('att-subj-filter').onchange = (e) => {
      ui.attendanceSubject = e.target.value;
      renderAttendance(root);
    };
    root.querySelectorAll('[data-st]').forEach((btn) => {
      btn.onclick = () => {
        ui.attendanceStatus = btn.dataset.st;
        renderAttendance(root);
      };
    });
    root.querySelectorAll('[data-edit-rec]').forEach((btn) => {
      btn.onclick = () => openAttendanceModal(state.records.find((r) => r.id === btn.dataset.editRec));
    });
    root.querySelectorAll('[data-del-rec]').forEach((btn) => {
      btn.onclick = () => {
        const rec = state.records.find((r) => r.id === btn.dataset.delRec);
        openConfirm('Delete Attendance Record', `Delete the ${rec.status.toLowerCase()} record on ${formatDate(rec.date)}?`, 'Delete Record', true, () => {
          state.records = state.records.filter((r) => r.id !== rec.id);
          saveState(state);
          showToast('Attendance record deleted.');
          render();
        });
      };
    });
  }

  function renderCalculator(root) {
    const overall = computeMetrics(state.records);
    const summaries = state.subjects.map((subject) => ({
      subject,
      ...computeMetrics(state.records.filter((r) => r.subjectId === subject.id)),
    }));
    const base = ui.calcScope === 'overall' ? overall : summaries.find((s) => s.subject.id === ui.calcScope) || overall;
    const projPresent = base.present + Math.max(0, ui.calcPresent);
    const projConducted = base.conducted + Math.max(0, ui.calcPresent) + Math.max(0, ui.calcAbsent);
    const projPct = calcPercentage(projPresent, projConducted);
    const projTier = calcTier(projPresent, projConducted);
    const projNeeded = calcClassesNeededFor75(projPresent, projConducted);

    root.innerHTML = `
      <section class="page-header">
        <div><h1 class="page-title">Attendance Calculator</h1><p class="page-subtitle">Formula: (Present Classes / Total Conducted Classes) × 100 · Target: 75%</p></div>
      </section>
      <section class="kpi-grid">
        <div class="kpi-card highlight"><div class="kpi-label">Overall Percentage</div><div class="kpi-value" style="color:var(--accent)">${overall.percentage.toFixed(1)}%</div><div class="kpi-sub ${tierClass(overall.tier)}">${overall.tier}</div></div>
        <div class="kpi-card"><div class="kpi-label">Conducted</div><div class="kpi-value">${overall.conducted}</div></div>
        <div class="kpi-card"><div class="kpi-label">Present</div><div class="kpi-value text-good">${overall.present}</div></div>
        <div class="kpi-card"><div class="kpi-label">Absent</div><div class="kpi-value text-warning">${overall.absent}</div></div>
        <div class="kpi-card"><div class="kpi-label">Classes for 75%</div><div class="kpi-value">${overall.classesNeeded}</div><div class="kpi-sub">${overall.classesNeeded > 0 ? 'Consecutive needed' : `Safe buffer: ${overall.safeMargin}`}</div></div>
      </section>
      <section class="panel">
        <div class="panel-head"><div><h2 class="panel-title">Subject-Wise 75% Eligibility Table</h2><p class="panel-desc">Good ≥ 85% · Satisfactory 75–84% · Low Attendance Warning &lt; 75%</p></div></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Subject</th><th class="text-right">Present</th><th class="text-right">Absent</th><th class="text-right">Conducted</th><th class="text-right">%</th><th>Indicator</th><th class="text-right">75% Requirement</th></tr></thead>
          <tbody>
            ${summaries.map((s) => `<tr>
              <td><strong>${escapeHtml(s.subject.name)}</strong><div class="mono text-muted" style="font-size:12px;">${escapeHtml(s.subject.code)}</div></td>
              <td class="text-right mono text-good">${s.present}</td>
              <td class="text-right mono text-warning">${s.absent}</td>
              <td class="text-right mono">${s.conducted}</td>
              <td class="text-right mono"><strong>${s.percentage.toFixed(1)}%</strong></td>
              <td><span class="${tierClass(s.tier)}">${escapeHtml(s.tier)}</span></td>
              <td class="text-right">${s.classesNeeded > 0 ? `<span class="text-warning">Attend +${s.classesNeeded} consecutive</span>` : `<span class="text-good">Eligible · Can miss ${s.safeMargin}</span>`}</td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </section>
      <section class="panel panel-pad">
        <h2 class="panel-title">What-If Attendance Simulator</h2>
        <div class="form-grid" style="margin-top:14px;">
          <div>
            <div class="form-field">
              <label for="calc-scope">Scope</label>
              <select id="calc-scope" class="select">
                <option value="overall" ${ui.calcScope === 'overall' ? 'selected' : ''}>Overall Attendance</option>
                ${state.subjects.map((s) => `<option value="${s.id}" ${ui.calcScope === s.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-grid">
              <div class="form-field"><label for="calc-p">Upcoming Present</label><input id="calc-p" type="number" min="0" max="100" class="input mono" value="${ui.calcPresent}" /></div>
              <div class="form-field"><label for="calc-a">Upcoming Absent</label><input id="calc-a" type="number" min="0" max="100" class="input mono" value="${ui.calcAbsent}" /></div>
            </div>
          </div>
          <div class="kpi-card highlight" style="display:flex;flex-direction:column;justify-content:center;">
            <div class="kpi-label">Projected Attendance</div>
            <div class="kpi-value" style="color:var(--accent)">${projPct.toFixed(1)}%</div>
            <div class="${tierClass(projTier)}" style="font-size:13px;margin-top:4px;">${projTier} (${projPresent}/${projConducted})</div>
            <div class="kpi-sub" style="margin-top:8px;">${projNeeded > 0 ? `Still need +${projNeeded} consecutive classes for 75%.` : 'Meets the 75% attendance requirement.'}</div>
          </div>
        </div>
      </section>
    `;

    document.getElementById('calc-scope').onchange = (e) => { ui.calcScope = e.target.value; renderCalculator(root); };
    document.getElementById('calc-p').oninput = (e) => { ui.calcPresent = Math.max(0, Number(e.target.value) || 0); renderCalculator(root); };
    document.getElementById('calc-a').oninput = (e) => { ui.calcAbsent = Math.max(0, Number(e.target.value) || 0); renderCalculator(root); };
  }

  function renderReports(root) {
    const subjMap = new Map(state.subjects.map((s) => [s.id, s]));
    const q = ui.reportSearch.trim().toLowerCase();
    const filtered = state.records.filter((r) => {
      if (ui.reportFrom && r.date < ui.reportFrom) return false;
      if (ui.reportTo && r.date > ui.reportTo) return false;
      if (ui.reportSubject !== 'All' && r.subjectId !== ui.reportSubject) return false;
      if (!q) return true;
      const s = subjMap.get(r.subjectId);
      return r.topic.toLowerCase().includes(q) || r.teacher.toLowerCase().includes(q) || (s && s.name.toLowerCase().includes(q));
    });
    const summary = computeMetrics(filtered);

    let rows = [];
    if (ui.reportMode === 'subject') {
      rows = state.subjects
        .map((s) => ({ key: s.id, label: `${s.name} (${s.code})`, ...computeMetrics(filtered.filter((r) => r.subjectId === s.id)) }))
        .filter((r) => r.conducted > 0);
    } else {
      const buckets = new Map();
      filtered.forEach((r) => {
        let key = r.date;
        let label = formatDate(r.date);
        if (ui.reportMode === 'weekly') {
          const [y, m, d] = r.date.split('-').map(Number);
          const dt = new Date(Date.UTC(y, m - 1, d));
          dt.setUTCDate(dt.getUTCDate() - ((dt.getUTCDay() || 7) - 1));
          key = dt.toISOString().slice(0, 10);
          label = `Week of ${formatDate(key)}`;
        } else if (ui.reportMode === 'monthly') {
          key = r.date.slice(0, 7);
          const [y, m] = key.split('-').map(Number);
          label = new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        }
        if (!buckets.has(key)) buckets.set(key, { label, items: [] });
        buckets.get(key).items.push(r);
      });
      rows = Array.from(buckets.entries()).map(([key, b]) => ({ key, label: b.label, ...computeMetrics(b.items) }));
    }

    rows.sort((a, b) => {
      if (ui.reportSort === 'date-asc') return a.key.localeCompare(b.key);
      if (ui.reportSort === 'pct-desc') return b.percentage - a.percentage;
      if (ui.reportSort === 'pct-asc') return a.percentage - b.percentage;
      return b.key.localeCompare(a.key);
    });

    root.innerHTML = `
      <section class="page-header">
        <div><h1 class="page-title">Attendance Reports</h1><p class="page-subtitle">Daily, weekly, monthly, and subject-wise reports with CSV export.</p></div>
        <button type="button" id="export-csv-btn" class="btn btn-primary">Export CSV</button>
      </section>
      <div class="toolbar">
        <div class="segmented">
          ${[['daily', 'Daily'], ['weekly', 'Weekly'], ['monthly', 'Monthly'], ['subject', 'Subject-Wise']].map(([id, label]) => `<button type="button" class="seg-btn ${ui.reportMode === id ? 'active' : ''}" data-rmode="${id}">${label}</button>`).join('')}
        </div>
        <div class="toolbar-group">
          <input id="rep-from" type="date" class="input mono" style="width:148px;" value="${ui.reportFrom}" aria-label="From date" />
          <input id="rep-to" type="date" class="input mono" style="width:148px;" value="${ui.reportTo}" aria-label="To date" />
          <select id="rep-subj" class="select" style="width:170px;">
            <option value="All">All Subjects</option>
            ${state.subjects.map((s) => `<option value="${s.id}" ${ui.reportSubject === s.id ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
          </select>
          <select id="rep-sort" class="select" style="width:165px;">
            <option value="date-desc" ${ui.reportSort === 'date-desc' ? 'selected' : ''}>Newest First</option>
            <option value="date-asc" ${ui.reportSort === 'date-asc' ? 'selected' : ''}>Oldest First</option>
            <option value="pct-desc" ${ui.reportSort === 'pct-desc' ? 'selected' : ''}>Highest %</option>
            <option value="pct-asc" ${ui.reportSort === 'pct-asc' ? 'selected' : ''}>Lowest %</option>
          </select>
        </div>
      </div>
      <section class="kpi-grid" style="grid-template-columns:repeat(4,minmax(0,1fr));">
        <div class="kpi-card"><div class="kpi-label">Filtered Sessions</div><div class="kpi-value">${summary.conducted}</div></div>
        <div class="kpi-card"><div class="kpi-label">Present</div><div class="kpi-value text-good">${summary.present}</div></div>
        <div class="kpi-card"><div class="kpi-label">Absent</div><div class="kpi-value text-warning">${summary.absent}</div></div>
        <div class="kpi-card highlight"><div class="kpi-label">Average</div><div class="kpi-value" style="color:var(--accent)">${summary.percentage.toFixed(1)}%</div></div>
      </section>
      <section class="panel">
        <div class="table-wrap"><table>
          <thead><tr><th>Period / Subject</th><th class="text-right">Conducted</th><th class="text-right">Present</th><th class="text-right">Absent</th><th class="text-right">%</th><th class="text-right">Status</th></tr></thead>
          <tbody>
            ${rows.length === 0 ? `<tr><td colspan="6" class="text-muted">No records match the current filters.</td></tr>` : rows.map((r) => `<tr>
              <td><strong>${escapeHtml(r.label)}</strong></td>
              <td class="text-right mono">${r.conducted}</td>
              <td class="text-right mono text-good">${r.present}</td>
              <td class="text-right mono text-warning">${r.absent}</td>
              <td class="text-right mono"><strong>${r.percentage.toFixed(1)}%</strong></td>
              <td class="text-right"><span class="${tierClass(r.tier)}">${escapeHtml(r.tier)}</span></td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </section>
    `;

    root.querySelectorAll('[data-rmode]').forEach((btn) => { btn.onclick = () => { ui.reportMode = btn.dataset.rmode; renderReports(root); }; });
    document.getElementById('rep-from').onchange = (e) => { ui.reportFrom = e.target.value; renderReports(root); };
    document.getElementById('rep-to').onchange = (e) => { ui.reportTo = e.target.value; renderReports(root); };
    document.getElementById('rep-subj').onchange = (e) => { ui.reportSubject = e.target.value; renderReports(root); };
    document.getElementById('rep-sort').onchange = (e) => { ui.reportSort = e.target.value; renderReports(root); };
    document.getElementById('export-csv-btn').onclick = () => {
      const esc = (v) => { const s = String(v ?? '').replace(/"/g, '""'); return /[",\n]/.test(s) ? `"${s}"` : s; };
      const lines = ['Date,Subject Code,Subject Name,Topic,Status,Teacher,Remarks'];
      filtered.forEach((r) => {
        const s = subjMap.get(r.subjectId);
        lines.push([r.date, s?.code || '', s?.name || '', r.topic, r.status, r.teacher, r.remarks].map(esc).join(','));
      });
      const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `attendease-report-${ui.reportMode}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Exported ${filtered.length} records to CSV.`);
    };
  }

  function renderCalendar(root) {
    const subjMap = new Map(state.subjects.map((s) => [s.id, s]));
    const firstDay = new Date(ui.calYear, ui.calMonth, 1).getDay();
    const totalDays = new Date(ui.calYear, ui.calMonth + 1, 0).getDate();
    const monthLabel = new Date(ui.calYear, ui.calMonth, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const byDate = new Map();
    state.records.forEach((r) => {
      if (!byDate.has(r.date)) byDate.set(r.date, []);
      byDate.get(r.date).push(r);
    });

    const cells = [];
    for (let i = 0; i < firstDay; i += 1) cells.push('<div class="cal-empty"></div>');
    for (let d = 1; d <= totalDays; d += 1) {
      const iso = `${ui.calYear}-${String(ui.calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const items = byDate.get(iso) || [];
      const p = items.filter((r) => r.status === 'Present').length;
      const a = items.length - p;
      cells.push(`
        <button type="button" class="cal-day ${ui.calSelected === iso ? 'selected' : ''}" data-cal-day="${iso}">
          <span class="mono" style="font-size:12px;font-weight:600;">${d}</span>
          <span class="mono" style="font-size:11px;">
            ${p > 0 ? `<span class="text-good">${p}P</span> ` : ''}
            ${a > 0 ? `<span class="text-warning">${a}A</span>` : ''}
          </span>
        </button>
      `);
    }

    const selectedItems = byDate.get(ui.calSelected) || [];

    root.innerHTML = `
      <section class="page-header">
        <div><h1 class="page-title">Attendance Calendar</h1><p class="page-subtitle">Monthly attendance view with daily session inspector.</p></div>
      </section>
      <div class="grid-calendar">
        <section class="panel panel-pad">
          <div class="toolbar" style="padding-bottom:14px;border-bottom:1px solid var(--border-color);">
            <h2 class="panel-title">${escapeHtml(monthLabel)}</h2>
            <div class="toolbar-group">
              <button type="button" id="cal-prev" class="btn btn-secondary">Prev</button>
              <button type="button" id="cal-today" class="btn btn-secondary">Today</button>
              <button type="button" id="cal-next" class="btn btn-secondary">Next</button>
            </div>
          </div>
          <div class="calendar-weekdays"><div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div></div>
          <div class="calendar-days">${cells.join('')}</div>
        </section>
        <section class="panel panel-pad">
          <div class="toolbar" style="padding-bottom:14px;border-bottom:1px solid var(--border-color);">
            <div><div class="kpi-label">Selected Date</div><h2 class="panel-title">${formatDate(ui.calSelected)}</h2></div>
            <button type="button" id="cal-add-btn" class="btn btn-primary" style="padding:6px 12px;font-size:12px;">+ Add</button>
          </div>
          ${selectedItems.length === 0 ? `<p class="text-muted" style="margin-top:20px;font-size:13.5px;">No classes logged on ${formatDate(ui.calSelected)}.</p>` : selectedItems.map((r) => {
            const s = subjMap.get(r.subjectId);
            return `<div style="padding:12px 0;border-bottom:1px solid var(--border-color);">
              <div style="display:flex;justify-content:space-between;"><strong>${escapeHtml(s?.name || 'Unknown')}</strong><span class="${r.status === 'Present' ? 'text-good' : 'text-warning'}">${r.status}</span></div>
              <div style="font-size:13px;margin-top:4px;">${escapeHtml(r.topic)}</div>
              <div class="text-muted" style="font-size:12px;margin-top:2px;">Faculty: ${escapeHtml(r.teacher)}</div>
            </div>`;
          }).join('')}
        </section>
      </div>
    `;

    document.getElementById('cal-prev').onclick = () => {
      if (ui.calMonth === 0) { ui.calMonth = 11; ui.calYear -= 1; } else ui.calMonth -= 1;
      renderCalendar(root);
    };
    document.getElementById('cal-next').onclick = () => {
      if (ui.calMonth === 11) { ui.calMonth = 0; ui.calYear += 1; } else ui.calMonth += 1;
      renderCalendar(root);
    };
    document.getElementById('cal-today').onclick = () => {
      const now = new Date();
      ui.calYear = now.getFullYear();
      ui.calMonth = now.getMonth();
      ui.calSelected = getTodayIso();
      renderCalendar(root);
    };
    document.getElementById('cal-add-btn').onclick = () => openAttendanceModal(null, undefined, ui.calSelected);
    root.querySelectorAll('[data-cal-day]').forEach((btn) => {
      btn.onclick = () => { ui.calSelected = btn.dataset.calDay; renderCalendar(root); };
    });
  }

  function renderSettings(root) {
    root.innerHTML = `
      <section class="page-header">
        <div><h1 class="page-title">Settings & Preferences</h1><p class="page-subtitle">Manage student profile, theme mode, and Local Storage data.</p></div>
      </section>
      <div class="grid-settings">
        <section class="panel panel-pad">
          <h2 class="panel-title" style="margin-bottom:14px;">Student Profile</h2>
          <form id="profile-form" novalidate>
            <div class="form-grid">
              <div class="form-field"><label for="pf-name">Student Name</label><input id="pf-name" class="input" required value="${escapeHtml(state.profile.name)}" /></div>
              <div class="form-field"><label for="pf-univ">University Name</label><input id="pf-univ" class="input" required value="${escapeHtml(state.profile.university)}" /></div>
            </div>
            <div class="form-field"><label for="pf-course">Course & Branch</label><input id="pf-course" class="input" required value="${escapeHtml(state.profile.course)}" /></div>
            <div class="form-grid">
              <div class="form-field"><label for="pf-sem">Semester</label><input id="pf-sem" class="input" required value="${escapeHtml(state.profile.semester)}" /></div>
              <div class="form-field"><label for="pf-year">Academic Year</label><input id="pf-year" class="input" required value="${escapeHtml(state.profile.academicYear)}" /></div>
            </div>
            <div class="form-actions"><button type="submit" class="btn btn-primary">Save Profile</button></div>
          </form>
        </section>
        <div style="display:flex;flex-direction:column;gap:20px;">
          <section class="panel panel-pad">
            <h2 class="panel-title">Appearance</h2>
            <div class="form-grid" style="margin-top:14px;">
              <button type="button" id="theme-light" class="btn ${state.theme === 'light' ? 'btn-primary' : 'btn-secondary'}">Light Theme</button>
              <button type="button" id="theme-dark" class="btn ${state.theme === 'dark' ? 'btn-primary' : 'btn-secondary'}">Dark Theme</button>
            </div>
          </section>
          <section class="panel panel-pad">
            <h2 class="panel-title">Local Storage Data</h2>
            <p class="panel-desc" style="margin:6px 0 16px;">Storing ${state.subjects.length} subjects and ${state.records.length} attendance records.</p>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <button type="button" id="reset-demo-btn" class="btn btn-secondary">Reset Demo Data</button>
              <button type="button" id="clear-data-btn" class="btn btn-danger">Clear Demo & Attendance Data</button>
            </div>
          </section>
        </div>
      </div>
    `;

    document.getElementById('profile-form').onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById('pf-name').value.trim();
      const university = document.getElementById('pf-univ').value.trim();
      const course = document.getElementById('pf-course').value.trim();
      const semester = document.getElementById('pf-sem').value.trim();
      const academicYear = document.getElementById('pf-year').value.trim();
      if (!name || !university || !course || !semester || !academicYear) {
        showToast('All student profile fields are required.');
        return;
      }
      state.profile = { name, university, course, semester, academicYear };
      saveState(state);
      syncThemeAndSidebar();
      showToast('Student profile saved.');
    };
    document.getElementById('theme-light').onclick = () => { state.theme = 'light'; saveState(state); render(); };
    document.getElementById('theme-dark').onclick = () => { state.theme = 'dark'; saveState(state); render(); };
    document.getElementById('reset-demo-btn').onclick = () => {
      openConfirm('Reset Demo Data', 'Restore the REVA University demo subjects and 45 attendance records?', 'Reset Demo Data', false, () => {
        const currentTheme = state.theme;
        state = createDemoData();
        state.theme = currentTheme;
        saveState(state);
        showToast('Demo data restored.');
        render();
      });
    };
    document.getElementById('clear-data-btn').onclick = () => {
      openConfirm('Clear All Data', 'Remove all subjects and attendance records from Local Storage?', 'Clear All Data', true, () => {
        state.subjects = [];
        state.records = [];
        saveState(state);
        showToast('All attendance data cleared.');
        render();
      });
    };
  }

  function switchModule(moduleId) {
    activeModule = moduleId;
    document.querySelectorAll('.nav-item').forEach((btn) => {
      const active = btn.dataset.module === moduleId;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    const labels = {
      dashboard: 'Dashboard',
      subjects: 'Subjects',
      attendance: 'Attendance',
      calculator: 'Calculator',
      reports: 'Reports',
      calendar: 'Calendar',
      settings: 'Settings',
    };
    document.getElementById('active-module-title').textContent = labels[moduleId] || 'Dashboard';
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('mobile-backdrop').hidden = true;
    render();
  }

  function render() {
    syncThemeAndSidebar();
    const root = document.getElementById('app-content');
    if (activeModule === 'dashboard') renderDashboard(root);
    else if (activeModule === 'subjects') renderSubjects(root);
    else if (activeModule === 'attendance') renderAttendance(root);
    else if (activeModule === 'calculator') renderCalculator(root);
    else if (activeModule === 'reports') renderReports(root);
    else if (activeModule === 'calendar') renderCalendar(root);
    else if (activeModule === 'settings') renderSettings(root);
  }

  // Global Event Listeners
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.onclick = () => switchModule(btn.dataset.module);
  });
  document.getElementById('sidebar-profile-btn').onclick = () => switchModule('settings');
  document.getElementById('topbar-mark-btn').onclick = () => openAttendanceModal(null);
  document.getElementById('modal-close-btn').onclick = closeModal;
  document.getElementById('modal-overlay').onclick = (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
  };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  const openMenu = () => {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('mobile-backdrop').hidden = false;
  };
  const closeMenu = () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('mobile-backdrop').hidden = true;
  };
  document.getElementById('open-sidebar-btn').onclick = openMenu;
  document.getElementById('close-sidebar-btn').onclick = closeMenu;
  document.getElementById('mobile-backdrop').onclick = closeMenu;

  render();
})();
