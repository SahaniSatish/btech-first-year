// Gates Institute of Technology - Gates IT CAI Study Hub Application Logic

const STATE = {
  activeTab: 'dashboard',
  theme: localStorage.getItem('btech_theme') || 'light',
  studentName: localStorage.getItem('btech_student_name') || '',
  targetSgpa: parseFloat(localStorage.getItem('btech_target_sgpa')) || 8.5,
  completedUnits: JSON.parse(localStorage.getItem('btech_completed_units') || '{}'),
  tasks: JSON.parse(localStorage.getItem('btech_tasks') || '[]'),
  userTimetable: JSON.parse(localStorage.getItem('gates_user_timetable') || 'null'),
  isEditingTimetable: false,
  userExams: JSON.parse(localStorage.getItem('gates_user_exams') || '[]'),
  timer: {
    duration: 25 * 60,
    remaining: 25 * 60,
    isRunning: false,
    intervalId: null,
    mode: 'work'
  },
  calculator: {
    subjects: []
  },
  quiz: {
    currentQuestionIndex: 0,
    selectedOption: null,
    score: 0,
    isAnswered: false
  }
};

// Sound Synthesizer for Focus Timer
function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.setValueAtTime(880.00, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.8);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.8);
  } catch (e) {
    console.log("AudioContext chime not permitted without gesture", e);
  }
}

// Toast notification helper
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  const bgClass = type === 'success'
    ? 'bg-emerald-600 text-white'
    : type === 'warning'
    ? 'bg-amber-600 text-white'
    : 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900';
  toast.className = `flex items-center gap-2 px-4 py-2.5 rounded-lg shadow-lg text-sm font-medium transition-all duration-300 transform translate-y-2 opacity-0 max-w-sm ${bgClass}`;
  toast.innerHTML = `
    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
    <span>${escapeHtml(message)}</span>
  `;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
  });
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Theme Handling
function initTheme() {
  if (STATE.theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

function toggleTheme() {
  STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('btech_theme', STATE.theme);
  initTheme();
}

// Navigation Tab Switcher
function switchTab(tabId) {
  STATE.activeTab = tabId;
  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
  const activeContent = document.getElementById(`tab-${tabId}`);
  if (activeContent) activeContent.classList.remove('hidden');

  document.querySelectorAll('.nav-tab').forEach(btn => {
    if (btn.dataset.tab === tabId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  if (tabId === 'timetable') renderTimetable();
  if (tabId === 'exams') renderExamCalendar();
  if (tabId === 'calculator') initCalculator();
  if (tabId === 'formulas') renderFormulas();
  if (tabId === 'quiz') renderQuiz();
  if (tabId === 'dashboard') updateDashboardStats();
}

// Render Subjects Cards
function renderSubjectCards() {
  const container = document.getElementById('subjectsGrid');
  if (!container) return;

  container.innerHTML = BTECH_DATA.subjects.map(subject => {
    const completedCount = subject.units.filter(u => STATE.completedUnits[`${subject.id}-u${u.unitNumber}`]).length;
    const progressPercent = Math.round((completedCount / subject.units.length) * 100);

    return `
      <div class="glass-panel p-6 rounded-2xl card-hover flex flex-col justify-between border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 shadow-sm transition">
        <div>
          <div class="flex items-start justify-between mb-3">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800">
              ${subject.code} • ${subject.credits} Credits
            </span>
            <span class="text-xs font-medium text-slate-500 dark:text-slate-400">
              ${completedCount}/${subject.units.length} Units Done
            </span>
          </div>

          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-1">${subject.title}</h3>
          <p class="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-3 flex items-center gap-1">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
            Faculty: ${subject.faculty} (${subject.facultyPhone})
          </p>
          <p class="text-slate-600 dark:text-slate-300 text-sm mb-5 leading-relaxed">${subject.description}</p>

          <!-- Progress Bar -->
          <div class="mb-5">
            <div class="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span>Syllabus Covered</span>
              <span class="font-semibold text-blue-600 dark:text-blue-400">${progressPercent}%</span>
            </div>
            <div class="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
              <div class="bg-blue-600 h-2 rounded-full transition-all duration-500" style="width: ${progressPercent}%"></div>
            </div>
          </div>

          <!-- Unit tags -->
          <div class="space-y-1.5 mb-6">
            ${subject.units.map(unit => `
              <div class="flex items-center justify-between text-xs py-1 px-2.5 rounded-md bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800/80">
                <span class="truncate font-medium text-slate-700 dark:text-slate-300">Unit ${unit.unitNumber}: ${unit.title}</span>
                <input type="checkbox" 
                  class="rounded border-slate-300 text-blue-600 focus:ring-blue-500 ml-2" 
                  ${STATE.completedUnits[`${subject.id}-u${unit.unitNumber}`] ? 'checked' : ''} 
                  onchange="toggleUnitDone('${subject.id}', ${unit.unitNumber}, this.checked)">
              </div>
            `).join('')}
          </div>
        </div>

        <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
          <button onclick="openSubjectModal('${subject.id}')" class="flex-1 py-2 px-3 text-sm font-semibold rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition text-center flex items-center justify-center gap-1.5">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
            Study Notes, PYQs & Faculty
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function toggleUnitDone(subjectId, unitNumber, isChecked) {
  const key = `${subjectId}-u${unitNumber}`;
  if (isChecked) {
    STATE.completedUnits[key] = true;
    showToast(`Unit ${unitNumber} marked as completed!`, 'success');
  } else {
    delete STATE.completedUnits[key];
  }
  localStorage.setItem('btech_completed_units', JSON.stringify(STATE.completedUnits));
  renderSubjectCards();
  updateDashboardStats();
}

// Subject Detail Modal
function openSubjectModal(subjectId) {
  const subject = BTECH_DATA.subjects.find(s => s.id === subjectId);
  if (!subject) return;

  const modal = document.getElementById('subjectModal');
  const modalContent = document.getElementById('subjectModalContent');
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div class="p-6 md:p-8">
      <div class="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 mb-2">
            ${subject.code} • ${subject.credits} Credits • Gates IT CAI
          </span>
          <h2 class="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">${subject.title}</h2>
          <div class="flex flex-wrap items-center gap-3 mt-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <span class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">Faculty: <strong class="text-slate-900 dark:text-white">${subject.faculty}</strong></span>
            <a href="tel:${subject.facultyPhone}" class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 hover:underline flex items-center gap-1 font-bold">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              ${subject.facultyPhone}
            </a>
          </div>
        </div>
        <button onclick="closeSubjectModal()" class="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>

      <div class="mt-6 space-y-8">
        
        <!-- Unit Wise Topics & Tips -->
        <section>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
            Unit-Wise Syllabus Breakdown & Exam Focus
          </h3>
          <div class="space-y-4">
            ${subject.units.map(unit => `
              <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
                <div class="flex items-center justify-between mb-2">
                  <h4 class="font-bold text-slate-900 dark:text-white">Unit ${unit.unitNumber}: ${unit.title}</h4>
                  <span class="text-xs px-2 py-0.5 rounded font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">Syllabus Core</span>
                </div>
                <ul class="list-disc list-inside text-sm text-slate-600 dark:text-slate-300 space-y-1 mb-3">
                  ${unit.topics.map(topic => `<li>${topic}</li>`).join('')}
                </ul>
                <div class="text-xs bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800 text-amber-800 dark:text-amber-300 p-2.5 rounded-lg flex items-start gap-2">
                  <span class="font-bold uppercase tracking-wider">Exam Tip:</span>
                  <span>${unit.summary}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Most Recurring PYQ Questions -->
        <section>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
            High Probability Semester Exam Questions (PYQs)
          </h3>
          <div class="space-y-3">
            ${subject.pyqs.map((q, idx) => `
              <div class="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start justify-between gap-4">
                <div class="flex items-start gap-3">
                  <span class="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    ${idx + 1}
                  </span>
                  <p class="text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">${q.question}</p>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <span class="text-xs font-semibold px-2 py-0.5 rounded-md ${q.frequency === 'Very High' ? 'badge-freq-very-high' : 'badge-freq-high'}">
                    ${q.frequency}
                  </span>
                  <span class="text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                    ${q.marks}M
                  </span>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Recommended Free Video Channels -->
        <section>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
            Best Recommended YouTube Lectures
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${subject.channels.map(ch => `
              <a href="${ch.url}" target="_blank" rel="noopener noreferrer" class="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-red-400 dark:hover:border-red-500 bg-slate-50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 transition flex items-center justify-between group">
                <div>
                  <h4 class="font-bold text-sm text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition flex items-center gap-1.5">
                    ${ch.name}
                    <svg class="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                  </h4>
                  <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${ch.desc}</p>
                </div>
                <span class="p-2 rounded-lg bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 group-hover:scale-110 transition">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </span>
              </a>
            `).join('')}
          </div>
        </section>

        <!-- Fast Formula Vault for Subject -->
        <section>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            Key Exam Formulas & Quick Reference
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${subject.cheatSheet.map(item => `
              <div class="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-white">
                <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">${item.title}</span>
                <p class="text-sm font-mono text-amber-300 mt-1 font-semibold">${item.formula}</p>
              </div>
            `).join('')}
          </div>
        </section>

      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeSubjectModal() {
  const modal = document.getElementById('subjectModal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

// Render Updated 6-Day Timetable (Mon to Sat) & Faculty List
const DEFAULT_PERIOD_SLOTS = [
  { id: "p1", label: "Period 1", time: "9:30 AM - 10:30 AM" },
  { id: "p2", label: "Period 2", time: "10:30 AM - 11:30 AM" },
  { id: "p3", label: "Period 3", time: "12:10 PM - 1:10 PM" },
  { id: "p4", label: "Period 4", time: "1:10 PM - 2:10 PM" },
  { id: "p5", label: "Period 5", time: "2:10 PM - 3:10 PM" },
  { id: "p6", label: "Period 6", time: "3:10 PM - 4:10 PM" }
];
const TIMETABLE_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function createEmptyTimetableDraft() {
  const schedule = {};
  TIMETABLE_DAYS.forEach(day => {
    schedule[day] = DEFAULT_PERIOD_SLOTS.map(() => ({ subject: "", room: "" }));
  });
  return { periods: DEFAULT_PERIOD_SLOTS.map(p => ({ ...p })), schedule };
}

function renderTimetable() {
  const container = document.getElementById('timetableGrid');
  if (!container) return;

  const showEditor = !STATE.userTimetable || STATE.isEditingTimetable;

  if (showEditor) {
    const draft = STATE.userTimetable
      ? JSON.parse(JSON.stringify(STATE.userTimetable))
      : createEmptyTimetableDraft();

    container.innerHTML = `
      <div class="p-4 sm:p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span class="inline-block px-2 py-0.5 rounded bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider mb-1">Timetable Setup</span>
          <h3 class="font-bold text-sm text-amber-950 dark:text-amber-200">Add or Scan Your College Timetable</h3>
          <p class="text-xs text-amber-800 dark:text-amber-300">Scan a photo with your camera, load the Gates CAI-C schedule, or fill in periods manually.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <button type="button" onclick="openTimetableScanner()" class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition flex items-center gap-1.5">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            Scan with Camera
          </button>
          <button type="button" onclick="loadDefaultTimetablePreset()" class="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-700 text-xs font-bold text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition">
            Load CAI-C Default
          </button>
          ${STATE.userTimetable ? `<button type="button" onclick="cancelTimetableEdit()" class="px-3 py-2 rounded-xl border border-amber-300 dark:border-amber-700 text-xs font-semibold text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition">Cancel</button>` : ''}
        </div>
      </div>

      <form id="timetableEditorForm" onsubmit="saveUserTimetable(event)" class="space-y-4">
        <div class="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th class="py-3 px-3 border-r border-slate-200 dark:border-slate-800">Day</th>
                ${draft.periods.map((p, pIdx) => `
                  <th class="py-2.5 px-2.5 border-r border-slate-200 dark:border-slate-800 min-w-[140px]">
                    <div class="font-bold">${escapeHtml(p.label)}</div>
                    <input type="text" data-period-time="${pIdx}" value="${escapeHtml(p.time)}" placeholder="Time..."
                      class="mt-1 w-full text-[10px] font-normal bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-1.5 py-0.5 text-slate-600 dark:text-slate-300">
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
              ${TIMETABLE_DAYS.map(day => `
                <tr>
                  <td class="py-3 px-3 font-extrabold text-blue-600 dark:text-blue-400 border-r border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30">${day}</td>
                  ${draft.periods.map((_, pIdx) => {
                    const cell = (draft.schedule[day] && draft.schedule[day][pIdx]) || { subject: "", room: "" };
                    return `
                      <td class="p-2 border-r border-slate-200 dark:border-slate-800 space-y-1">
                        <input type="text" data-day="${day}" data-p="${pIdx}" data-field="subject" value="${escapeHtml(cell.subject || '')}" placeholder="Subject..."
                          class="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500">
                        <input type="text" data-day="${day}" data-p="${pIdx}" data-field="room" value="${escapeHtml(cell.room || '')}" placeholder="Room (opt)"
                          class="w-full text-[10px] bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-0.5 text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500">
                      </td>
                    `;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="flex flex-wrap items-center justify-end gap-3">
          <button type="submit" class="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition">
            Save College Timetable
          </button>
        </div>
      </form>
    `;
  } else {
    const periods = STATE.userTimetable.periods;
    const schedule = STATE.userTimetable.schedule;

    container.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
          Your college timetable is saved
        </span>
        <div class="flex flex-wrap items-center gap-2">
          <button onclick="openTimetableScanner()" class="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            Scan Camera
          </button>
          <button onclick="shareTimetableLink()" class="px-3.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
            Share Timetable
          </button>
          <button onclick="startTimetableEdit()" class="px-3.5 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-xs font-bold hover:bg-blue-100 dark:hover:bg-blue-900/60 transition">
            Edit Timetable
          </button>
          <button onclick="clearUserTimetable()" class="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            Clear
          </button>
        </div>
      </div>

      <div class="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <table class="w-full text-center text-xs">
          <thead class="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th class="py-3 px-3 border-r border-slate-200 dark:border-slate-800 text-left">Period / Day</th>
              ${periods.map(p => `
                <th class="py-3 px-3 border-r border-slate-200 dark:border-slate-800 whitespace-nowrap">
                  <div>${escapeHtml(p.label)}</div>
                  <div class="text-[10px] font-normal text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(p.time)}</div>
                </th>
              `).join('')}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-800/80">
            ${TIMETABLE_DAYS.map(day => `
              <tr class="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition">
                <td class="py-4 px-3 font-extrabold text-blue-600 dark:text-blue-400 border-r border-slate-200 dark:border-slate-800 text-left bg-slate-50/60 dark:bg-slate-800/30">
                  ${day}
                </td>
                ${(schedule[day] || []).map(slot => {
                  const subj = (slot.subject || '').trim();
                  if (!subj) {
                    return `<td class="py-3 px-2 border-r border-slate-200 dark:border-slate-800 text-slate-300 dark:text-slate-700">—</td>`;
                  }
                  return `
                    <td class="py-3 px-2 border-r border-slate-200 dark:border-slate-800">
                      <span class="inline-block px-2 py-1 rounded-md text-[11px] font-bold border bg-blue-50 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 border-blue-200 dark:border-blue-800">
                        ${escapeHtml(subj)}
                      </span>
                      ${slot.room ? `<div class="text-[10px] text-slate-500 dark:text-slate-400 mt-1 truncate max-w-[120px] mx-auto">${escapeHtml(slot.room)}</div>` : ''}
                    </td>
                  `;
                }).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // Render Faculty Directory
  const facultyContainer = document.getElementById('facultyDirectoryList');
  if (facultyContainer) {
    facultyContainer.innerHTML = BTECH_DATA.facultyList.map(f => `
      <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-3 shadow-sm">
        <div>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${f.type === 'Laboratory' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'}">
            ${f.type} • ${f.short}
          </span>
          <h4 class="font-bold text-sm text-slate-900 dark:text-white mt-1">${f.course}</h4>
          <p class="text-xs text-slate-600 dark:text-slate-300 mt-0.5">${f.faculty}</p>
        </div>
        <a href="tel:${f.phone}" class="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900 transition flex items-center gap-1.5 text-xs font-bold shrink-0">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
          ${f.phone}
        </a>
      </div>
    `).join('');
  }
}

function saveUserTimetable(e) {
  e.preventDefault();
  const form = e.target;
  const periods = DEFAULT_PERIOD_SLOTS.map((p, idx) => {
    const timeInput = form.querySelector(`[data-period-time="${idx}"]`);
    return { id: p.id, label: p.label, time: timeInput ? timeInput.value.trim() || p.time : p.time };
  });

  const schedule = {};
  let hasAnySubject = false;
  TIMETABLE_DAYS.forEach(day => {
    schedule[day] = periods.map((_, pIdx) => {
      const subjEl = form.querySelector(`[data-day="${day}"][data-p="${pIdx}"][data-field="subject"]`);
      const roomEl = form.querySelector(`[data-day="${day}"][data-p="${pIdx}"][data-field="room"]`);
      const subject = subjEl ? subjEl.value.trim() : '';
      const room = roomEl ? roomEl.value.trim() : '';
      if (subject) hasAnySubject = true;
      return { subject, room };
    });
  });

  if (!hasAnySubject) {
    showToast('Please enter at least one class subject in your timetable.', 'info');
    return;
  }

  STATE.userTimetable = { periods, schedule };
  STATE.isEditingTimetable = false;
  localStorage.setItem('gates_user_timetable', JSON.stringify(STATE.userTimetable));
  renderTimetable();
  updateDashboardStats();
  showToast('College timetable saved!', 'success');
}

function startTimetableEdit() {
  STATE.isEditingTimetable = true;
  renderTimetable();
}

function cancelTimetableEdit() {
  STATE.isEditingTimetable = false;
  renderTimetable();
}

function clearUserTimetable() {
  STATE.userTimetable = null;
  STATE.isEditingTimetable = false;
  localStorage.removeItem('gates_user_timetable');
  renderTimetable();
  updateDashboardStats();
  showToast('Timetable cleared. Please add your college timetable.', 'info');
}

// Render User-Added Exam Timetable
function renderExamCalendar() {
  const container = document.getElementById('examCalendarContainer');
  if (!container) return;

  const sortedExams = [...STATE.userExams].sort((a, b) => new Date(a.date + 'T00:00:00') - new Date(b.date + 'T00:00:00'));
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingExams = sortedExams.filter(ex => new Date(ex.date + 'T00:00:00') >= today);
  const nextExam = upcomingExams[0] || null;
  const nextDiffDays = nextExam
    ? Math.ceil((new Date(nextExam.date + 'T00:00:00') - today) / (1000 * 60 * 60 * 24))
    : null;

  container.innerHTML = `
    <div class="space-y-6">
      ${nextExam ? `
        <div class="p-5 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-500/20">
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider mb-2">
            Next Upcoming Exam
          </span>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 class="text-xl font-black">${escapeHtml(nextExam.name)}${nextExam.subject ? ` • ${escapeHtml(nextExam.subject)}` : ''}</h3>
              <p class="text-xs text-orange-100 mt-0.5">${escapeHtml(nextExam.date)}${nextExam.time ? ` • ${escapeHtml(nextExam.time)}` : ''}</p>
            </div>
            <div class="flex items-baseline gap-2">
              <span class="text-3xl font-black">${nextDiffDays}</span>
              <span class="text-xs uppercase font-bold tracking-wider text-orange-200">Days to go</span>
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Add Exam Timetable Form -->
      <div class="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4 mb-5">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Your Exam Schedule</span>
            <h3 class="text-xl font-black text-slate-900 dark:text-white mt-0.5">Add Your Exam Timetable</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Enter your Mid-Term or Semester exam dates below or load the Gates Sem-1 calendar.</p>
          </div>
          <button type="button" onclick="loadDefaultExamPreset()" class="px-3.5 py-2 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 text-xs font-bold hover:bg-orange-100 dark:hover:bg-orange-900/50 transition shrink-0">
            Load Gates Sem-1 Exams
          </button>
        </div>

        <form onsubmit="addUserExam(event)" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input type="text" id="examNameInput" required placeholder="Exam Name (e.g. I Mid-Term)"
            class="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <input type="text" id="examSubjectInput" required placeholder="Subject (e.g. LA & C)"
            class="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <input type="date" id="examDateInput" required
            class="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <input type="text" id="examTimeInput" placeholder="Time (e.g. 10:00 AM - 1:00 PM)"
            class="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <button type="submit" class="py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition">
            + Add Exam
          </button>
        </form>
      </div>

      <!-- User Exam List -->
      <div class="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-4">My Exam Timetable</h3>
        ${sortedExams.length === 0 ? `
          <div class="text-center py-8 px-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-300 dark:border-slate-700">
            <p class="text-sm font-bold text-slate-700 dark:text-slate-300">No Exam Timetable Added Yet</p>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Use the form above to add your exam dates and subjects.</p>
          </div>
        ` : `
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-sm">
              <thead class="bg-slate-50 dark:bg-slate-800/60 text-xs font-bold uppercase text-slate-500 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th class="py-3 px-4">Exam</th>
                  <th class="py-3 px-4">Subject</th>
                  <th class="py-3 px-4">Date</th>
                  <th class="py-3 px-4">Time</th>
                  <th class="py-3 px-4 text-center">Status</th>
                  <th class="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800/80">
                ${sortedExams.map(ex => {
                  const d = Math.ceil((new Date(ex.date + 'T00:00:00') - today) / (1000 * 60 * 60 * 24));
                  const statusBadge = d < 0
                    ? '<span class="px-2 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">Completed</span>'
                    : d === 0
                    ? '<span class="px-2 py-0.5 rounded-full text-xs font-bold bg-orange-100 text-orange-800 dark:bg-orange-900/60 dark:text-orange-300">Today</span>'
                    : `<span class="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">In ${d} day${d === 1 ? '' : 's'}</span>`;

                  return `
                    <tr>
                      <td class="py-3 px-4 font-bold text-slate-900 dark:text-white">${escapeHtml(ex.name)}</td>
                      <td class="py-3 px-4 text-slate-700 dark:text-slate-300">${escapeHtml(ex.subject)}</td>
                      <td class="py-3 px-4 font-mono text-slate-600 dark:text-slate-400">${escapeHtml(ex.date)}</td>
                      <td class="py-3 px-4 text-slate-600 dark:text-slate-400">${escapeHtml(ex.time || '—')}</td>
                      <td class="py-3 px-4 text-center">${statusBadge}</td>
                      <td class="py-3 px-4 text-right">
                        <button onclick="deleteUserExam(${ex.id})" class="text-xs font-semibold text-red-600 hover:text-red-700 dark:text-red-400">Delete</button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    </div>
  `;
}

function addUserExam(e) {
  e.preventDefault();
  const name = document.getElementById('examNameInput').value.trim();
  const subject = document.getElementById('examSubjectInput').value.trim();
  const date = document.getElementById('examDateInput').value;
  const time = document.getElementById('examTimeInput').value.trim();

  if (!name || !subject || !date) return;

  STATE.userExams.push({ id: Date.now(), name, subject, date, time });
  localStorage.setItem('gates_user_exams', JSON.stringify(STATE.userExams));
  renderExamCalendar();
  updateDashboardStats();
  showToast('Exam added to your timetable!', 'success');
}

function deleteUserExam(id) {
  STATE.userExams = STATE.userExams.filter(ex => ex.id !== id);
  localStorage.setItem('gates_user_exams', JSON.stringify(STATE.userExams));
  renderExamCalendar();
  updateDashboardStats();
  showToast('Exam removed', 'info');
}

// Render Lab Programs (Python)
function renderLabPrograms(filterCategory = 'all') {
  const container = document.getElementById('labProgramsList');
  if (!container) return;

  const programs = filterCategory === 'all' 
    ? BTECH_DATA.labPrograms 
    : BTECH_DATA.labPrograms.filter(p => p.category.toLowerCase().includes(filterCategory.toLowerCase()));

  container.innerHTML = programs.map(p => `
    <div class="glass-panel p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 shadow-sm transition">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div>
          <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 mb-1">
            ${p.category}
          </span>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white">${p.title}</h3>
        </div>
        <span class="text-xs font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
          ${p.complexity}
        </span>
      </div>

      <p class="text-slate-600 dark:text-slate-300 text-sm mb-4">${p.description}</p>

      <!-- Code Container -->
      <div class="relative rounded-xl overflow-hidden bg-slate-950 border border-slate-800 mb-4">
        <div class="flex items-center justify-between px-4 py-2 bg-slate-900/80 border-b border-slate-800 text-xs text-slate-400">
          <span class="font-mono">main.py</span>
          <button onclick="copyCode('${p.id}')" class="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
            <span>Copy Python Code</span>
          </button>
        </div>
        <pre class="p-4 text-xs font-mono text-emerald-400 overflow-x-auto max-h-72 leading-relaxed"><code id="code-${p.id}">${escapeHtml(p.code)}</code></pre>
      </div>

      <!-- Sample I/O -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800">
          <span class="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Example Input:</span>
          <span class="font-mono text-slate-600 dark:text-slate-400 whitespace-pre-line">${p.inputExample}</span>
        </div>
        <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800">
          <span class="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Expected Output:</span>
          <span class="font-mono text-slate-600 dark:text-slate-400 whitespace-pre-line">${p.outputExample}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function escapeHtml(string) {
  return String(string).replace(/[&<>"']/g, function (s) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[s];
  });
}

function copyCode(progId) {
  const p = BTECH_DATA.labPrograms.find(item => item.id === progId);
  if (!p) return;
  navigator.clipboard.writeText(p.code).then(() => {
    showToast('Python code copied to clipboard!', 'success');
  });
}

// Formulas Cheat Sheet Vault
function renderFormulas(query = '') {
  const container = document.getElementById('formulaVaultList');
  if (!container) return;

  const allItems = [];
  BTECH_DATA.subjects.forEach(sub => {
    sub.cheatSheet.forEach(sheet => {
      allItems.push({
        subject: sub.title,
        code: sub.code,
        title: sheet.title,
        formula: sheet.formula
      });
    });
  });

  const filtered = query.trim() === ''
    ? allItems
    : allItems.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.subject.toLowerCase().includes(query.toLowerCase()) || 
        item.formula.toLowerCase().includes(query.toLowerCase())
      );

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-12 text-slate-400">
        <p class="text-base font-semibold">No formulas found matching "${escapeHtml(query)}"</p>
        <p class="text-xs mt-1">Try searching for "eigenvalue", "numerical aperture", "prompt", or "cia"</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => `
    <div class="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
            ${escapeHtml(item.subject)}
          </span>
        </div>
        <h4 class="font-bold text-slate-900 dark:text-white text-base mb-2">${escapeHtml(item.title)}</h4>
      </div>
      <div class="mt-3 p-3 rounded-xl bg-slate-950 font-mono text-amber-300 text-sm overflow-x-auto border border-slate-800">
        ${escapeHtml(item.formula)}
      </div>
    </div>
  `).join('');
}

// SGPA / CGPA Calculator Logic
const GRADE_POINTS = {
  'O': 10,
  'A+': 9,
  'A': 8,
  'B+': 7,
  'B': 6,
  'C': 5,
  'P': 4,
  'F': 0
};

function initCalculator() {
  if (!STATE.calculator.subjects || STATE.calculator.subjects.length === 0) {
    STATE.calculator.subjects = [
      { name: "Linear Algebra & Calculus (LA & C)", credits: 3.5, grade: 'A' },
      { name: "Physics for Advanced Computing (PHY)", credits: 3.5, grade: 'A' },
      { name: "Computational Thinking & Python (PYTHON)", credits: 3.0, grade: 'O' },
      { name: "Engineering Graphics (EG)", credits: 3.0, grade: 'A' },
      { name: "AI Tools and Applications (AI TOOLS)", credits: 2.0, grade: 'A+' },
      { name: "Cyber Security Awareness (CYBER)", credits: 1.5, grade: 'O' },
      { name: "Python Lab (PYTHON LAB)", credits: 1.5, grade: 'O' },
      { name: "Physics Lab (PHY LAB)", credits: 1.5, grade: 'A+' },
      { name: "Engineering Workshop (EW LAB)", credits: 1.5, grade: 'A' },
      { name: "NSS / Community Service / Library", credits: 0.5, grade: 'O' }
    ];
  }
  renderCalculatorTable();
  calculateSgpa();
}

function renderCalculatorTable() {
  const tbody = document.getElementById('calculatorRows');
  if (!tbody) return;

  tbody.innerHTML = STATE.calculator.subjects.map((sub, index) => `
    <tr class="border-b border-slate-100 dark:border-slate-800/80">
      <td class="py-3 px-4">
        <input type="text" value="${escapeHtml(sub.name)}" onchange="updateCalcSubject(${index}, 'name', this.value)"
          class="w-full text-sm font-medium bg-transparent border-0 focus:ring-1 focus:ring-blue-500 rounded px-1.5 py-1 text-slate-800 dark:text-slate-200">
      </td>
      <td class="py-3 px-4 text-center">
        <input type="number" min="0.5" max="10" step="0.5" value="${sub.credits}" onchange="updateCalcSubject(${index}, 'credits', parseFloat(this.value) || 0)"
          class="w-20 text-center text-sm font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-1 text-slate-800 dark:text-slate-200">
      </td>
      <td class="py-3 px-4 text-center">
        <select onchange="updateCalcSubject(${index}, 'grade', this.value)"
          class="text-sm font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-1 px-3 text-slate-800 dark:text-slate-200">
          ${Object.keys(GRADE_POINTS).map(g => `
            <option value="${g}" ${sub.grade === g ? 'selected' : ''}>${g} (${GRADE_POINTS[g]} pts)</option>
          `).join('')}
        </select>
      </td>
      <td class="py-3 px-4 text-right">
        <button onclick="removeCalcSubject(${index})" class="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
        </button>
      </td>
    </tr>
  `).join('');
}

function addCalcRow() {
  STATE.calculator.subjects.push({
    name: "New Subject / Elective",
    credits: 3.0,
    grade: 'A'
  });
  renderCalculatorTable();
  calculateSgpa();
}

function removeCalcSubject(index) {
  STATE.calculator.subjects.splice(index, 1);
  renderCalculatorTable();
  calculateSgpa();
}

function updateCalcSubject(index, field, value) {
  STATE.calculator.subjects[index][field] = value;
  calculateSgpa();
}

function calculateSgpa() {
  let totalCredits = 0;
  let totalGradePoints = 0;

  STATE.calculator.subjects.forEach(sub => {
    const cred = parseFloat(sub.credits) || 0;
    const pts = GRADE_POINTS[sub.grade] ?? 0;
    totalCredits += cred;
    totalGradePoints += (cred * pts);
  });

  const sgpa = totalCredits > 0 ? (totalGradePoints / totalCredits) : 0;
  const percentage = sgpa > 0 ? ((sgpa - 0.75) * 10) : 0;

  const sgpaDisplay = document.getElementById('calcSgpaValue');
  const percentageDisplay = document.getElementById('calcPercentageValue');
  const totalCreditsDisplay = document.getElementById('calcTotalCredits');

  if (sgpaDisplay) sgpaDisplay.innerText = sgpa.toFixed(2);
  if (percentageDisplay) percentageDisplay.innerText = `${Math.max(0, percentage).toFixed(1)}%`;
  if (totalCreditsDisplay) totalCreditsDisplay.innerText = totalCredits.toFixed(1);
}

// Pomodoro Timer Logic
function setTimerMode(mode) {
  STATE.timer.mode = mode;
  if (STATE.timer.isRunning) pauseTimer();

  if (mode === 'work') STATE.timer.duration = 25 * 60;
  if (mode === 'shortBreak') STATE.timer.duration = 5 * 60;
  if (mode === 'longBreak') STATE.timer.duration = 15 * 60;

  STATE.timer.remaining = STATE.timer.duration;
  updateTimerDisplay();

  document.querySelectorAll('.timer-mode-btn').forEach(btn => {
    if (btn.dataset.mode === mode) {
      btn.classList.add('bg-blue-600', 'text-white');
      btn.classList.remove('bg-slate-100', 'text-slate-600', 'dark:bg-slate-800', 'dark:text-slate-300');
    } else {
      btn.classList.remove('bg-blue-600', 'text-white');
      btn.classList.add('bg-slate-100', 'text-slate-600', 'dark:bg-slate-800', 'dark:text-slate-300');
    }
  });
}

function toggleTimer() {
  if (STATE.timer.isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function startTimer() {
  STATE.timer.isRunning = true;
  const btn = document.getElementById('timerToggleBtn');
  if (btn) btn.innerHTML = `
    <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    Pause Focus
  `;

  document.getElementById('timerDisplay')?.classList.add('timer-running');

  STATE.timer.intervalId = setInterval(() => {
    STATE.timer.remaining--;
    updateTimerDisplay();

    if (STATE.timer.remaining <= 0) {
      clearInterval(STATE.timer.intervalId);
      STATE.timer.isRunning = false;
      playChime();
      showToast('Timer finished! Take a break.', 'success');
      setTimerMode(STATE.timer.mode === 'work' ? 'shortBreak' : 'work');
    }
  }, 1000);
}

function pauseTimer() {
  STATE.timer.isRunning = false;
  clearInterval(STATE.timer.intervalId);
  const btn = document.getElementById('timerToggleBtn');
  if (btn) btn.innerHTML = `
    <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    Start Focus
  `;
  document.getElementById('timerDisplay')?.classList.remove('timer-running');
}

function resetTimer() {
  pauseTimer();
  STATE.timer.remaining = STATE.timer.duration;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const minutes = Math.floor(STATE.timer.remaining / 60);
  const seconds = STATE.timer.remaining % 60;
  const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const displayEl = document.getElementById('timerDisplay');
  if (displayEl) displayEl.innerText = timeStr;

  const circle = document.getElementById('timerCircleProgress');
  if (circle) {
    const totalLength = 2 * Math.PI * 88;
    const progress = STATE.timer.remaining / STATE.timer.duration;
    const offset = totalLength - (progress * totalLength);
    circle.style.strokeDasharray = `${totalLength}`;
    circle.style.strokeDashoffset = `${offset}`;
  }
}

// Tasks & To-Do List
function saveTasks() {
  localStorage.setItem('btech_tasks', JSON.stringify(STATE.tasks));
}

function renderTasks() {
  const container = document.getElementById('taskList');
  if (!container) return;

  container.innerHTML = STATE.tasks.map(task => `
    <div class="flex items-center justify-between p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 transition ${task.done ? 'opacity-60 line-through' : ''}">
      <div class="flex items-center gap-3">
        <input type="checkbox" ${task.done ? 'checked' : ''} onchange="toggleTaskDone(${task.id})"
          class="rounded text-blue-600 focus:ring-blue-500 w-4 h-4 border-slate-300 dark:border-slate-700">
        <span class="text-sm font-medium text-slate-800 dark:text-slate-200">${escapeHtml(task.text)}</span>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${
          task.priority === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-400' :
          task.priority === 'Medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400' :
          'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
        }">${escapeHtml(task.priority)}</span>
        <button onclick="deleteTask(${task.id})" class="text-slate-400 hover:text-red-500 p-1">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>
    </div>
  `).join('');
}

function addTask() {
  const input = document.getElementById('newTaskInput');
  const prioritySelect = document.getElementById('newTaskPriority');
  if (!input || !input.value.trim()) return;

  const newTask = {
    id: Date.now(),
    text: input.value.trim(),
    priority: prioritySelect ? prioritySelect.value : 'Medium',
    done: false
  };

  STATE.tasks.unshift(newTask);
  saveTasks();
  renderTasks();
  updateDashboardStats();
  input.value = '';
}

function toggleTaskDone(id) {
  const task = STATE.tasks.find(t => t.id === id);
  if (task) {
    task.done = !task.done;
    saveTasks();
    renderTasks();
    updateDashboardStats();
  }
}

function deleteTask(id) {
  STATE.tasks = STATE.tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
  updateDashboardStats();
}

// Practice Quiz Engine
function renderQuiz() {
  const q = BTECH_DATA.quizQuestions[STATE.quiz.currentQuestionIndex];
  const container = document.getElementById('quizContainer');
  if (!container || !q) return;

  const total = BTECH_DATA.quizQuestions.length;
  const currentNum = STATE.quiz.currentQuestionIndex + 1;

  container.innerHTML = `
    <div class="glass-panel p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 shadow-sm max-w-2xl mx-auto">
      <div class="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-4">
        <span class="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
          ${q.subject}
        </span>
        <span>Question ${currentNum} of ${total}</span>
      </div>

      <h3 class="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-6 leading-relaxed whitespace-pre-line">
        ${q.question}
      </h3>

      <div class="space-y-3 mb-6">
        ${q.options.map((opt, idx) => {
          let btnClass = "border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 hover:border-blue-400 dark:hover:border-blue-500 text-slate-800 dark:text-slate-200";
          if (STATE.quiz.isAnswered) {
            if (idx === q.answer) {
              btnClass = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-300 font-semibold";
            } else if (idx === STATE.quiz.selectedOption && idx !== q.answer) {
              btnClass = "border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-300";
            } else {
              btnClass = "opacity-50 border-slate-200 dark:border-slate-800";
            }
          }
          return `
            <button onclick="handleQuizAnswer(${idx})" ${STATE.quiz.isAnswered ? 'disabled' : ''}
              class="w-full text-left p-4 rounded-xl border text-sm font-medium transition flex items-center justify-between ${btnClass}">
              <span>${opt}</span>
              ${STATE.quiz.isAnswered && idx === q.answer ? `
                <svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              ` : ''}
              ${STATE.quiz.isAnswered && idx === STATE.quiz.selectedOption && idx !== q.answer ? `
                <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              ` : ''}
            </button>
          `;
        }).join('')}
      </div>

      ${STATE.quiz.isAnswered ? `
        <div class="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 text-blue-900 dark:text-blue-300 text-xs mb-6 leading-relaxed">
          <span class="font-bold block mb-1">Concept Explanation:</span>
          ${q.explanation}
        </div>
        <div class="flex items-center justify-between">
          <span class="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Score: ${STATE.quiz.score} / ${currentNum}
          </span>
          <button onclick="nextQuizQuestion()" class="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition">
            ${currentNum === total ? 'View Final Result' : 'Next Question &rarr;'}
          </button>
        </div>
      ` : ''}
    </div>
  `;
}

function handleQuizAnswer(index) {
  if (STATE.quiz.isAnswered) return;
  STATE.quiz.selectedOption = index;
  STATE.quiz.isAnswered = true;

  const q = BTECH_DATA.quizQuestions[STATE.quiz.currentQuestionIndex];
  if (index === q.answer) {
    STATE.quiz.score++;
    showToast('Correct answer! +1 point', 'success');
  } else {
    showToast('Incorrect! Check explanation.', 'info');
  }

  renderQuiz();
}

function nextQuizQuestion() {
  const total = BTECH_DATA.quizQuestions.length;
  if (STATE.quiz.currentQuestionIndex + 1 < total) {
    STATE.quiz.currentQuestionIndex++;
    STATE.quiz.selectedOption = null;
    STATE.quiz.isAnswered = false;
    renderQuiz();
  } else {
    showQuizCompletion();
  }
}

function showQuizCompletion() {
  const container = document.getElementById('quizContainer');
  const total = BTECH_DATA.quizQuestions.length;
  const pct = Math.round((STATE.quiz.score / total) * 100);

  container.innerHTML = `
    <div class="glass-panel p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-center max-w-md mx-auto shadow-sm">
      <div class="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 mx-auto flex items-center justify-center mb-4">
        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      </div>
      <h3 class="text-2xl font-black text-slate-900 dark:text-white mb-2">Quiz Completed!</h3>
      <p class="text-slate-600 dark:text-slate-400 text-sm mb-6">Great performance! Here is your result:</p>
      
      <div class="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/60 mb-6">
        <div class="text-4xl font-extrabold text-blue-600 dark:text-blue-400">${STATE.quiz.score} / ${total}</div>
        <div class="text-xs font-semibold text-slate-500 uppercase mt-1 tracking-wider">${pct}% Accuracy</div>
      </div>

      <button onclick="resetQuiz()" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition">
        Retake Quiz
      </button>
    </div>
  `;
}

function resetQuiz() {
  STATE.quiz.currentQuestionIndex = 0;
  STATE.quiz.selectedOption = null;
  STATE.quiz.isAnswered = false;
  STATE.quiz.score = 0;
  renderQuiz();
}

// Update Dashboard Counters
function updateDashboardStats() {
  const nameEl = document.getElementById('studentNameGreeting');
  if (nameEl) nameEl.innerText = STATE.studentName || 'Enter Name';

  const heroTitleEl = document.getElementById('heroWelcomeTitle');
  if (heroTitleEl) {
    heroTitleEl.innerText = STATE.studentName
      ? `Welcome, ${STATE.studentName} • Gates IT CAI`
      : 'Gates IT CAI Study & Exam Hub';
  }

  const ttAlert = document.getElementById('mandatoryTimetableAlert');
  if (ttAlert) {
    ttAlert.classList.toggle('hidden', Boolean(STATE.userTimetable));
  }

  const targetEl = document.getElementById('dashTargetSgpa');
  if (targetEl) targetEl.innerText = STATE.targetSgpa.toFixed(1);

  let totalUnits = 0;
  let completedCount = 0;
  BTECH_DATA.subjects.forEach(sub => {
    sub.units.forEach(u => {
      totalUnits++;
      if (STATE.completedUnits[`${sub.id}-u${u.unitNumber}`]) {
        completedCount++;
      }
    });
  });

  const completionPct = totalUnits > 0 ? Math.round((completedCount / totalUnits) * 100) : 0;
  const pctEl = document.getElementById('dashCompletionPct');
  if (pctEl) pctEl.innerText = `${completionPct}%`;

  const pendingTasks = STATE.tasks.filter(t => !t.done).length;
  const pendingEl = document.getElementById('dashPendingTasks');
  if (pendingEl) pendingEl.innerText = `${pendingTasks} pending`;

  renderTodayScheduleWidget();

  // Dynamic countdown from user-added exams
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcoming = [...STATE.userExams]
    .filter(ex => new Date(ex.date + 'T00:00:00') >= today)
    .sort((a, b) => new Date(a.date + 'T00:00:00') - new Date(b.date + 'T00:00:00'));

  const nextExam = upcoming[0] || null;
  const labelEl = document.getElementById('dashNextExamLabel');
  const countdownEl = document.getElementById('dashExamCountdown');
  const datesEl = document.getElementById('dashExamDates');
  const heroBadgeEl = document.getElementById('heroExamBadge');

  if (nextExam) {
    const diffDays = Math.ceil((new Date(nextExam.date + 'T00:00:00') - today) / (1000 * 60 * 60 * 24));
    if (labelEl) labelEl.innerText = `Next: ${nextExam.name}`;
    if (countdownEl) countdownEl.innerText = diffDays === 0 ? 'Today' : `${diffDays} Day${diffDays === 1 ? '' : 's'}`;
    if (datesEl) datesEl.innerText = `${nextExam.subject} (${nextExam.date})`;
    if (heroBadgeEl) {
      heroBadgeEl.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span> Next Exam: ${escapeHtml(nextExam.subject)} (${escapeHtml(nextExam.date)})`;
    }
  } else {
    if (labelEl) labelEl.innerText = 'Next Exam';
    if (countdownEl) countdownEl.innerText = '--';
    if (datesEl) datesEl.innerText = 'Add your exam timetable';
    if (heroBadgeEl) {
      heroBadgeEl.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span> Add Your Exam Timetable`;
    }
  }
}

function openNamePromptModal() {
  const modal = document.getElementById('namePromptModal');
  if (!modal) return;
  const nameInput = document.getElementById('studentNameInput');
  const sgpaInput = document.getElementById('studentSgpaInput');
  if (nameInput) nameInput.value = STATE.studentName || '';
  if (sgpaInput) sgpaInput.value = STATE.targetSgpa || '';
  modal.classList.remove('hidden');
  if (nameInput) setTimeout(() => nameInput.focus(), 50);
}

function saveNameModal(e) {
  e.preventDefault();
  const nameInput = document.getElementById('studentNameInput');
  const sgpaInput = document.getElementById('studentSgpaInput');
  const enteredName = nameInput ? nameInput.value.trim() : '';
  if (!enteredName) {
    showToast('Please enter your name to continue.', 'info');
    return;
  }
  STATE.studentName = enteredName;
  localStorage.setItem('btech_student_name', STATE.studentName);

  const parsedSgpa = sgpaInput ? parseFloat(sgpaInput.value) : NaN;
  if (!isNaN(parsedSgpa)) {
    STATE.targetSgpa = Math.min(10.0, Math.max(4.0, parsedSgpa));
    localStorage.setItem('btech_target_sgpa', STATE.targetSgpa);
  }

  const modal = document.getElementById('namePromptModal');
  if (modal) modal.classList.add('hidden');
  updateDashboardStats();
  showToast(`Welcome, ${STATE.studentName}!`, 'success');
}

function editStudentProfile() {
  openNamePromptModal();
}

// PWA Installation & Service Worker Handling
let deferredPrompt = null;

function isRunningStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    window.navigator.standalone === true ||
    document.referrer.includes('android-app://')
  );
}

function updateInstallButtonVisibility() {
  const btn = document.getElementById('installAppBtn');
  const heroBtn = document.getElementById('heroInstallBtn');
  const standalone = isRunningStandalone();

  if (btn) {
    btn.classList.toggle('hidden', standalone);
    btn.classList.toggle('flex', !standalone);
  }
  if (heroBtn) {
    heroBtn.classList.toggle('hidden', standalone);
    heroBtn.classList.toggle('flex', !standalone);
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  updateInstallButtonVisibility();
  const nativeBox = document.getElementById('installNativePromptBox');
  if (nativeBox) nativeBox.classList.remove('hidden');
});

window.addEventListener('appinstalled', () => {
  deferredPrompt = null;
  updateInstallButtonVisibility();
  closeInstallGuideModal();
  showToast('Gates IT CAI installed!', 'success');
});

function triggerNativeInstall() {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  deferredPrompt.userChoice.then((choiceResult) => {
    if (choiceResult.outcome === 'accepted') {
      closeInstallGuideModal();
      showToast('App installed successfully!', 'success');
    }
    deferredPrompt = null;
    const nativeBox = document.getElementById('installNativePromptBox');
    if (nativeBox) nativeBox.classList.add('hidden');
    updateInstallButtonVisibility();
  });
}

function openInstallGuideModal() {
  const modal = document.getElementById('installGuideModal');
  if (!modal) return;

  const ua = navigator.userAgent || '';
  const isInApp = /WhatsApp|FBAN|FBAV|Instagram|Line\/|Telegram/i.test(ua);
  const inAppBanner = document.getElementById('installInAppBrowserBanner');
  const nativeBox = document.getElementById('installNativePromptBox');

  if (inAppBanner) inAppBanner.classList.toggle('hidden', !isInApp);
  if (nativeBox) nativeBox.classList.toggle('hidden', !deferredPrompt);

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeInstallGuideModal() {
  const modal = document.getElementById('installGuideModal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
}

function installPWA() {
  if (isRunningStandalone()) {
    showToast('App is already installed and running!', 'success');
    return;
  }
  if (deferredPrompt) {
    triggerNativeInstall();
  } else {
    openInstallGuideModal();
  }
}

// Service Worker Registration for offline use
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.log('ServiceWorker registration error:', err);
    });
  });
}

// Initial Boot
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateInstallButtonVisibility();
  if (window.matchMedia) {
    const mq = window.matchMedia('(display-mode: standalone)');
    if (mq.addEventListener) mq.addEventListener('change', updateInstallButtonVisibility);
  }
  renderSubjectCards();
  renderLabPrograms();
  renderTasks();
  updateTimerDisplay();
  updateDashboardStats();

  if (!STATE.studentName) {
    openNamePromptModal();
  }

  checkSharedTimetableHash();

  const formulaSearch = document.getElementById('formulaSearchInput');
  if (formulaSearch) {
    formulaSearch.addEventListener('input', (e) => {
      renderFormulas(e.target.value);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSubjectModal();
      closeInstallGuideModal();
      if (typeof closeTimetableScanner === 'function') closeTimetableScanner();
    }
  });
});

// Load Default Gates CAI-C Timetable Preset
function loadDefaultTimetablePreset() {
  const periods = DEFAULT_PERIOD_SLOTS.map(p => ({ ...p }));
  const schedule = {};
  TIMETABLE_DAYS.forEach(day => {
    const rawSlots = (BTECH_DATA.timetable.schedule[day] || []).filter(s => !s.isBreak);
    schedule[day] = periods.map((_, idx) => {
      const slot = rawSlots[idx];
      return slot
        ? { subject: slot.code || slot.subject || '', room: slot.room || '' }
        : { subject: '', room: '' };
    });
  });

  STATE.userTimetable = { periods, schedule };
  STATE.isEditingTimetable = false;
  localStorage.setItem('gates_user_timetable', JSON.stringify(STATE.userTimetable));
  renderTimetable();
  updateDashboardStats();
  showToast('Gates CAI-C default timetable loaded!', 'success');
}

// Load Default Gates Sem-1 Exam Calendar Preset
function loadDefaultExamPreset() {
  const sem1 = BTECH_DATA.academicCalendar && BTECH_DATA.academicCalendar.semesters && BTECH_DATA.academicCalendar.semesters[0];
  if (!sem1 || !sem1.exams) return;

  const existingKeys = new Set(STATE.userExams.map(ex => `${ex.name}|${ex.date}`));
  let added = 0;
  sem1.exams.forEach((ex, idx) => {
    const key = `${ex.name}|${ex.startDate}`;
    if (!existingKeys.has(key)) {
      STATE.userExams.push({
        id: Date.now() + idx,
        name: ex.name,
        subject: ex.type === 'Lab' ? 'All Practical Labs' : 'All Core Theory Subjects',
        date: ex.startDate,
        time: ex.displayDates
      });
      added++;
    }
  });

  if (added === 0) {
    showToast('Gates Sem-1 exam dates are already loaded.', 'info');
    return;
  }

  localStorage.setItem('gates_user_exams', JSON.stringify(STATE.userExams));
  renderExamCalendar();
  updateDashboardStats();
  showToast(`Loaded ${added} Gates Sem-1 exam schedule entries!`, 'success');
}

// Parse time range string like "9:30 AM - 10:30 AM" to minutes since midnight
function parsePeriodRangeMinutes(timeStr) {
  if (!timeStr) return null;
  const matches = [...String(timeStr).matchAll(/(\d{1,2}):(\d{2})\s*(AM|PM)?/gi)];
  if (matches.length < 2) return null;
  const toMins = (m) => {
    let h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    const mer = (m[3] || '').toUpperCase();
    if (mer === 'PM' && h < 12) h += 12;
    if (mer === 'AM' && h === 12) h = 0;
    if (!mer && h >= 1 && h <= 6) h += 12;
    return h * 60 + min;
  };
  return { start: toMins(matches[0]), end: toMins(matches[1]) };
}

// Render Today's Live Schedule Card on Dashboard
function renderTodayScheduleWidget() {
  const container = document.getElementById('todayScheduleWidget');
  if (!container) return;

  if (!STATE.userTimetable || !STATE.userTimetable.schedule) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  container.classList.remove('hidden');
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const now = new Date();
  const jsDay = now.getDay();
  const isSunday = jsDay === 0;
  const activeDay = isSunday ? 'Mon' : dayNames[jsDay];
  const nowMins = now.getHours() * 60 + now.getMinutes();

  const periods = STATE.userTimetable.periods || DEFAULT_PERIOD_SLOTS;
  const daySlots = STATE.userTimetable.schedule[activeDay] || [];

  let currentIdx = -1;
  let nextIdx = -1;
  if (!isSunday) {
    periods.forEach((p, idx) => {
      const range = parsePeriodRangeMinutes(p.time);
      const subj = (daySlots[idx] && daySlots[idx].subject || '').trim();
      if (!range || !subj) return;
      if (nowMins >= range.start && nowMins < range.end) {
        currentIdx = idx;
      } else if (nowMins < range.start && nextIdx === -1) {
        nextIdx = idx;
      }
    });
  }

  container.innerHTML = `
    <div class="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">
            ${isSunday ? "Monday Preview" : "Today's Classes"} • ${activeDay}
          </span>
          <h3 class="font-black text-lg text-slate-900 dark:text-white mt-1">
            ${currentIdx >= 0
              ? `Now: ${escapeHtml(daySlots[currentIdx].subject)}${daySlots[currentIdx].room ? ` (${escapeHtml(daySlots[currentIdx].room)})` : ''}`
              : nextIdx >= 0
              ? `Up Next: ${escapeHtml(daySlots[nextIdx].subject)} (${escapeHtml(periods[nextIdx].time)})`
              : isSunday ? 'Sunday Break — Previewing Monday' : 'Classes Completed for Today'}
          </h3>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button onclick="openTimetableScanner()" class="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold hover:bg-blue-100 transition flex items-center gap-1.5">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            Rescan
          </button>
          <button onclick="switchTab('timetable')" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            Full Timetable
          </button>
        </div>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        ${periods.map((p, idx) => {
          const slot = daySlots[idx] || { subject: '', room: '' };
          const subj = (slot.subject || '').trim();
          const isCurrent = idx === currentIdx;
          const isNext = idx === nextIdx && currentIdx === -1;
          const ringClass = isCurrent
            ? 'border-blue-500 bg-blue-50/90 dark:bg-blue-950/50 ring-2 ring-blue-500/30'
            : isNext
            ? 'border-amber-400 bg-amber-50/60 dark:bg-amber-950/30'
            : 'border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40';
          return `
            <div class="p-3 rounded-2xl border ${ringClass} transition">
              <div class="flex items-center justify-between text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                <span>${escapeHtml(p.label)}</span>
                ${isCurrent ? '<span class="text-blue-600 dark:text-blue-400 uppercase">Live</span>' : isNext ? '<span class="text-amber-600 dark:text-amber-400 uppercase">Next</span>' : ''}
              </div>
              <div class="text-xs font-extrabold text-slate-900 dark:text-white truncate">${subj ? escapeHtml(subj) : '—'}</div>
              <div class="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">${escapeHtml(p.time)}</div>
              ${slot.room ? `<div class="text-[10px] font-semibold text-blue-600 dark:text-blue-400 mt-0.5 truncate">${escapeHtml(slot.room)}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

// Safe App Sharing (HTTPS Link Only — avoids local file/script security alerts)
function shareApp() {
  if (window.location.protocol === 'file:') {
    showToast('Open the deployed HTTPS web link (not file://) before sharing with friends!', 'warning');
    return;
  }

  const shareUrl = `${window.location.origin}${window.location.pathname}`;
  const shareData = {
    title: 'Gates IT CAI Study & Exam Hub',
    text: 'Check out the Gates IT CAI app with timetable camera scanner, syllabus, Python lab programs & SGPA calculator:',
    url: shareUrl
  };

  if (navigator.share) {
    navigator.share(shareData).catch((err) => {
      if (err && err.name !== 'AbortError') {
        copyShareText(shareUrl, 'App link copied! Share this HTTPS link with friends.');
      }
    });
  } else {
    copyShareText(shareUrl, 'HTTPS app link copied! Safe to share on WhatsApp.');
  }
}

function shareTimetableLink() {
  if (!STATE.userTimetable) {
    showToast('Save or scan a timetable first before sharing.', 'info');
    return;
  }
  if (window.location.protocol === 'file:') {
    showToast('Open the HTTPS web app to generate a shareable timetable link.', 'warning');
    return;
  }
  try {
    const json = JSON.stringify(STATE.userTimetable);
    const encoded = btoa(unescape(encodeURIComponent(json)));
    const shareUrl = `${window.location.origin}${window.location.pathname}#tt=${encoded}`;
    if (navigator.share) {
      navigator.share({
        title: 'My College Timetable • Gates IT CAI',
        text: 'Open this link to import my college timetable into Gates IT CAI:',
        url: shareUrl
      }).catch((err) => {
        if (err && err.name !== 'AbortError') {
          copyShareText(shareUrl, 'Timetable link copied!');
        }
      });
    } else {
      copyShareText(shareUrl, 'Timetable share link copied!');
    }
  } catch (e) {
    showToast('Could not create timetable share link.', 'warning');
  }
}

function copyShareText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg, 'success');
    }).catch(() => {
      prompt('Copy this safe HTTPS link to share:', text);
    });
  } else {
    prompt('Copy this safe HTTPS link to share:', text);
  }
}

function validateTimetablePayload(obj) {
  if (!obj || typeof obj !== 'object') return null;
  if (!Array.isArray(obj.periods) || obj.periods.length === 0 || obj.periods.length > 8) return null;
  if (!obj.schedule || typeof obj.schedule !== 'object') return null;

  const periods = obj.periods.slice(0, 6).map((p, idx) => ({
    id: `p${idx + 1}`,
    label: String((p && p.label) || `Period ${idx + 1}`).slice(0, 24),
    time: String((p && p.time) || DEFAULT_PERIOD_SLOTS[idx]?.time || '').slice(0, 32)
  }));

  const schedule = {};
  TIMETABLE_DAYS.forEach(day => {
    const dayArr = Array.isArray(obj.schedule[day]) ? obj.schedule[day] : [];
    schedule[day] = periods.map((_, idx) => {
      const slot = dayArr[idx] || {};
      return {
        subject: String(slot.subject || '').trim().slice(0, 60),
        room: String(slot.room || '').trim().slice(0, 30)
      };
    });
  });

  return { periods, schedule };
}

function checkSharedTimetableHash() {
  const hash = window.location.hash || '';
  if (!hash.startsWith('#tt=')) return;
  try {
    const encoded = hash.slice(4);
    if (!encoded || encoded.length > 16000) return;
    const json = decodeURIComponent(escape(atob(encoded)));
    const parsed = validateTimetablePayload(JSON.parse(json));
    if (!parsed) return;

    history.replaceState(null, '', window.location.pathname + window.location.search);
    STATE.userTimetable = parsed;
    STATE.isEditingTimetable = false;
    localStorage.setItem('gates_user_timetable', JSON.stringify(parsed));
    updateDashboardStats();
    switchTab('timetable');
    showToast('Shared timetable imported successfully!', 'success');
  } catch (e) {
    console.warn('Invalid shared timetable hash ignored');
  }
}
