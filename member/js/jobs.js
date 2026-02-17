/**
 * List Jobs (Projects) – demo/member/js/jobs.js
 * Mirrors original member/jobs.php + memberBackend/fetch_jobs.php UI:
 *   Desktop: grid-cols-12 row, Mobile: card layout with sections
 *   Checkbox dropdown filters for City/Agency/Department/Status
 *   Date range filters, sort, search, result count
 */
document.addEventListener('DOMContentLoaded', () => {
  /* ── DOM refs ─────────────────────────────────────────────── */
  const cityBtn   = document.getElementById('city-dropdown-btn');
  const cityDrop  = document.getElementById('city-dropdown');
  const cityCont  = document.getElementById('filter-city');

  const agencyBtn  = document.getElementById('agency-dropdown-btn');
  const agencyDrop = document.getElementById('agency-dropdown');
  const agencyCont = document.getElementById('filter-agency');

  const deptBtn  = document.getElementById('department-dropdown-btn');
  const deptDrop = document.getElementById('department-dropdown');
  const deptCont = document.getElementById('filter-department');

  const statusBtn  = document.getElementById('status-dropdown-btn');
  const statusDrop = document.getElementById('status-dropdown');
  const statusCont = document.getElementById('filter-status');

  const container   = document.getElementById('projects-container');
  const resultCount = document.getElementById('result-count');
  const filterForm  = document.getElementById('filter-form');

  filterForm.addEventListener('submit', e => e.preventDefault());

  /* ── Dropdown setup ───────────────────────────────────────── */
  function setupDropdown(button, dropdown) {
    if (!button || !dropdown) return;
    button.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      // close others
      document.querySelectorAll('.absolute.z-50').forEach(m => {
        if (m !== dropdown) m.classList.add('hidden');
      });
      const r = button.getBoundingClientRect();
      dropdown.style.top  = `${r.bottom + window.scrollY}px`;
      dropdown.style.left = `${r.left + window.scrollX}px`;
      dropdown.style.width = `${r.width}px`;
      dropdown.classList.toggle('hidden');
    });
    document.addEventListener('click', e => {
      if (!button.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.add('hidden');
      }
    });
  }

  setupDropdown(cityBtn, cityDrop);
  setupDropdown(agencyBtn, agencyDrop);
  setupDropdown(deptBtn, deptDrop);
  setupDropdown(statusBtn, statusDrop);

  /* ── Populate checkbox lists ──────────────────────────────── */
  function populateCheckboxList(cont, items) {
    cont.innerHTML = '';
    items.forEach(item => {
      const label = document.createElement('label');
      label.className = 'flex items-center gap-2 px-3 py-1 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer';
      label.innerHTML = `<input type="checkbox" value="${item}" class="filter-checkbox"> ${item}`;
      cont.appendChild(label);
    });
  }

  // Fill filters from MockData constants
  populateCheckboxList(cityCont, MockData.CITIES);
  populateCheckboxList(agencyCont, MockData.AGENCIES);
  populateCheckboxList(deptCont, MockData.DEPARTMENTS);
  populateCheckboxList(statusCont, ['Completed', 'In Progress', 'Pending', 'Delayed']);

  /* ── Helpers ──────────────────────────────────────────────── */
  function getSelectedValues(cont) {
    return Array.from(cont.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
  }

  function fmt(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const y = d.getFullYear();
    return `${m}/${day}/${y}`;
  }

  function getDaysInfo(dueDate) {
    if (!dueDate) return { text: '—', color: '' };
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    const diff = Math.ceil((due - now) / (1000 * 60 * 60 * 24));

    if (diff < 0) return { text: `${Math.abs(diff)} day${Math.abs(diff) !== 1 ? 's' : ''} overdue`, color: 'text-red-600 dark:text-red-400' };
    if (diff === 0) return { text: 'Due today', color: 'text-yellow-600 dark:text-yellow-400' };
    if (diff <= 7) return { text: `${diff} day${diff !== 1 ? 's' : ''} left`, color: 'text-yellow-600 dark:text-yellow-400' };
    return { text: `${diff} days left`, color: 'text-emerald-600 dark:text-emerald-400' };
  }

  function getStatusBadge(status) {
    const map = {
      'Completed':   'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
      'In Progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
      'Pending':     'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300',
      'Delayed':     'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300'
    };
    return map[status] || 'bg-gray-100 text-gray-800';
  }

  function getCompletionDays(job) {
    if (job.status !== 'Completed') return '—';
    const start = new Date(job.created_at);
    const due = new Date(job.due_date);
    const diff = Math.ceil((due - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : '—';
  }

  /* ── Load & Render ────────────────────────────────────────── */
  function loadJobs() {
    const user = App.getUser();
    if (!user) return;

    let jobs = MockData.getJobsByMemberId(user.userId);

    // Filters
    const cities  = getSelectedValues(cityCont);
    const agencies = getSelectedValues(agencyCont);
    const depts   = getSelectedValues(deptCont);
    const statuses = getSelectedValues(statusCont);
    const startDate = document.getElementById('filter-start').value;
    const dueDate   = document.getElementById('filter-due').value;
    const completedDate = document.getElementById('filter-completed').value;
    const search = document.getElementById('search-input').value.trim().toLowerCase();

    if (cities.length)   jobs = jobs.filter(j => cities.includes(j.city));
    if (agencies.length) jobs = jobs.filter(j => agencies.includes(j.agency));
    if (depts.length)    jobs = jobs.filter(j => depts.includes(j.department));
    if (statuses.length) jobs = jobs.filter(j => statuses.includes(j.status));
    if (startDate)       jobs = jobs.filter(j => j.created_at >= startDate);
    if (dueDate)         jobs = jobs.filter(j => j.created_at <= dueDate);
    if (completedDate)   jobs = jobs.filter(j => j.due_date <= completedDate);
    if (search) {
      jobs = jobs.filter(j =>
        j.job_title.toLowerCase().includes(search) ||
        j.client_name.toLowerCase().includes(search) ||
        (j.agency || '').toLowerCase().includes(search) ||
        String(j.id).includes(search)
      );
    }

    // Sort
    const sortBy = document.getElementById('sort-by').value;
    jobs.sort((a, b) => sortBy === 'oldest'
      ? new Date(a.created_at) - new Date(b.created_at)
      : new Date(b.created_at) - new Date(a.created_at)
    );

    resultCount.innerHTML = `<b>${jobs.length}</b>`;

    if (jobs.length === 0) {
      container.innerHTML = `
        <div class="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 border-2 border-gray-200 dark:border-gray-700 text-center">
          <svg class="w-16 h-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
          </svg>
          <p class="text-gray-600 dark:text-gray-400 font-semibold text-lg">No jobs found</p>
          <p class="text-gray-500 dark:text-gray-500 text-sm mt-2">Try adjusting your filters to see more results</p>
        </div>`;
      return;
    }

    container.innerHTML = jobs.map(job => {
      const members = MockData.getJobMembers(job.id);
      const memberNames = members.map(m => m.username);
      const membersStr = memberNames.join(', ');
      const days = getDaysInfo(job.due_date);
      const statusClass = getStatusBadge(job.status);
      const completionDays = getCompletionDays(job);

      return `
      <div class="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-4 md:p-5 border-2 border-gray-200 dark:border-gray-700
        shadow-lg hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.01]
        transition-all duration-300 ease-in-out group">

        <!-- MOBILE VIEW -->
        <div class="md:hidden space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1">
                <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded">ID: ${job.id}</span>
                <h3 class="font-bold text-gray-900 dark:text-white text-base leading-tight group-hover:text-[#63A45E] transition-colors">${job.job_title}</h3>
              </div>
              <p class="text-xs text-gray-500 dark:text-gray-400 font-medium flex items-center gap-1">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clip-rule="evenodd"/></svg>
                ${job.agency || '—'}
              </p>
            </div>
            <span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${statusClass}">${job.status}</span>
          </div>

          <div class="grid grid-cols-2 gap-3 text-xs">
            <div class="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2.5 border border-gray-200 dark:border-gray-700">
              <span class="text-gray-500 dark:text-gray-400 font-medium block mb-1">Client</span>
              <p class="font-semibold text-gray-900 dark:text-white text-sm">${job.client_name}</p>
            </div>
            <div class="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2.5 border border-gray-200 dark:border-gray-700 cursor-pointer" onclick="showMembersModal('${memberNames.map(n => n.replace(/'/g, "\\&#39;")).join(",")}')">
              <span class="text-gray-500 dark:text-gray-400 font-medium block mb-1">Members</span>
              <p class="font-semibold text-gray-900 dark:text-white text-sm truncate">${membersStr || '—'}</p>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3 text-xs">
            <div class="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2.5 border border-gray-200 dark:border-gray-700">
              <span class="text-gray-500 dark:text-gray-400 font-medium block mb-1">Start Date</span>
              <p class="font-semibold text-gray-900 dark:text-white text-sm">${fmt(job.created_at)}</p>
            </div>
            <div class="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2.5 border border-gray-200 dark:border-gray-700">
              <span class="text-gray-500 dark:text-gray-400 font-medium block mb-1">Due Date</span>
              <p class="font-semibold text-gray-900 dark:text-white text-sm">${fmt(job.due_date)}</p>
              <p class="text-xs font-bold ${days.color} mt-1">${days.text}</p>
            </div>
          </div>

          <div class="flex items-center justify-between pt-3 border-t-2 border-gray-200 dark:border-gray-700">
            <div class="text-xs bg-gray-50 dark:bg-gray-800/50 rounded-lg px-3 py-2 border border-gray-200 dark:border-gray-700">
              <span class="text-gray-500 dark:text-gray-400 font-medium">Completion:</span>
              <span class="font-bold text-gray-900 dark:text-white ml-1">${completionDays}</span>
            </div>
            <a href="view-details.html?id=${job.id}"
              class="px-5 py-2.5 text-sm bg-emerald-600 text-white font-semibold rounded-lg shadow hover:shadow-lg hover:scale-105 hover:bg-emerald-700 transition-all duration-200 flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
              View
            </a>
          </div>
        </div>

        <!-- DESKTOP VIEW -->
        <div class="hidden md:grid md:grid-cols-12 items-center gap-4 text-sm py-2">
          <div class="col-span-1 text-center">
            <span class="font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded text-xs">${job.id}</span>
          </div>
          <div class="col-span-2 font-bold text-gray-900 dark:text-white group-hover:text-[#63A45E] transition-colors">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 rounded-full bg-[#63A45E] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span>${job.job_title}</span>
            </div>
            <p class="text-xs text-gray-500 dark:text-gray-400 font-medium flex items-center gap-1 ml-4">
              <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clip-rule="evenodd"/></svg>
              ${job.agency || '—'}
            </p>
          </div>
          <div class="col-span-1 text-center">
            <span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold ${statusClass}">${job.status}</span>
          </div>
          <div class="col-span-2 font-semibold text-gray-900 dark:text-white">${job.client_name}</div>
          <div class="col-span-2 max-w-[180px] overflow-hidden text-ellipsis whitespace-nowrap font-medium text-gray-800 dark:text-gray-200 cursor-pointer"
            title="${memberNames.join(', ')}" onclick="showMembersModal('${memberNames.map(n => n.replace(/'/g, "\\&#39;")).join(",")}')">
            ${membersStr || '—'}
          </div>
          <div class="col-span-1 text-center font-semibold text-gray-900 dark:text-white">${fmt(job.created_at)}</div>
          <div class="col-span-1 text-center">
            <p class="font-semibold text-gray-900 dark:text-white">${fmt(job.due_date)}</p>
            <p class="text-xs font-bold ${days.color} mt-1">${days.text}</p>
          </div>
          <div class="col-span-1 text-center">
            <span class="font-bold text-gray-900 dark:text-white text-base">${completionDays}</span>
          </div>
          <a href="view-details.html?id=${job.id}"
            class="inline-flex items-center justify-center gap-2 px-2.5 py-1.5 text-sm bg-emerald-600 text-white font-semibold rounded-lg shadow hover:shadow-lg hover:scale-105 hover:bg-emerald-700 transition-all duration-200">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
            </svg>
            View
          </a>
        </div>
      </div>`;
    }).join('');
  }

  /* ── Event listeners ──────────────────────────────────────── */
  document.getElementById('filter-apply').addEventListener('click', e => { e.preventDefault(); loadJobs(); });
  document.getElementById('filter-reset').addEventListener('click', e => {
    e.preventDefault();
    filterForm.reset();
    document.querySelectorAll('.filter-checkbox').forEach(cb => cb.checked = false);
    loadJobs();
  });
  document.getElementById('sort-by').addEventListener('change', loadJobs);
  document.getElementById('search-input').addEventListener('input', () => {
    clearTimeout(window._searchTimeout);
    window._searchTimeout = setTimeout(loadJobs, 400);
  });

  // Initial load
  loadJobs();
});

/* ── Members Modal (global) ─────────────────────────────────── */
window.showMembersModal = function(allMembers) {
  const overlay = document.createElement('div');
  overlay.className = 'fixed inset-0 bg-black/50 flex justify-center items-center z-50 backdrop-blur-sm';
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });

  let membersArray = Array.isArray(allMembers)
    ? allMembers
    : allMembers.split(',').map(m => m.trim()).filter(Boolean);

  const chips = membersArray.map(m => `
    <span class="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-800
      text-emerald-800 dark:text-emerald-200 font-medium hover:bg-emerald-200 dark:hover:bg-emerald-700
      transition flex-shrink-0">${m}</span>
  `).join('');

  const modal = document.createElement('div');
  modal.className = 'bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-6 w-[90%] max-w-md text-center transform transition-transform duration-300 scale-95 hover:scale-100';
  modal.innerHTML = `
    <h2 class="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Project Members</h2>
    <div class="flex flex-wrap justify-center gap-2 max-h-64 overflow-y-auto p-4 border border-gray-200 dark:border-neutral-700 rounded-2xl bg-white/50 dark:bg-gray-800/50 scroll-area mb-4">
      ${chips}
    </div>
    <button id="closeMembersBtn" class="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2 rounded-xl shadow-lg transition-all duration-200 hover:scale-105">Close</button>
  `;
  overlay.appendChild(modal);
  document.body.appendChild(overlay);
  document.getElementById('closeMembersBtn').addEventListener('click', () => overlay.remove());
};
