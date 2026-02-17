/**
 * =============================================================================
 * JOBS.JS — Jobs Listing Page Logic
 * =============================================================================
 * Renders the jobs table with sorting, searching, filtering, pagination,
 * inline editing, and delete (archive) functionality.
 * =============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  populateFilterDropdowns();
  renderJobs();
  bindEvents();
});

// ─── State ────────────────────────────────────────────────────────────────────

let currentPage = 1;
const PAGE_SIZE = 10;

// ─── Get Filtered & Sorted Jobs ───────────────────────────────────────────────

function getFilteredJobs() {
  let jobs = MockData.getJobs().filter(j => j.request === "Approved" && !j.deleted);

  // Search
  const search = document.getElementById("search-input")?.value.toLowerCase().trim();
  if (search) {
    jobs = jobs.filter(j =>
      j.job_title.toLowerCase().includes(search) ||
      j.client_name.toLowerCase().includes(search) ||
      j.department.toLowerCase().includes(search) ||
      j.city.toLowerCase().includes(search)
    );
  }

  // Filters
  const status = document.getElementById("filter-status")?.value;
  const city = document.getElementById("filter-city")?.value;
  const dept = document.getElementById("filter-dept")?.value;

  if (status) jobs = jobs.filter(j => j.status === status);
  if (city) jobs = jobs.filter(j => j.city === city);
  if (dept) jobs = jobs.filter(j => j.department === dept);

  // Sort
  const sortBy = document.getElementById("sort-by")?.value;
  if (sortBy === "oldest") jobs.sort((a, b) => a.created_at.localeCompare(b.created_at));
  else if (sortBy === "nearest_due") jobs.sort((a, b) => a.due_date.localeCompare(b.due_date));
  else jobs.sort((a, b) => b.created_at.localeCompare(a.created_at)); // newest

  return jobs;
}

// ─── Render Jobs Table ────────────────────────────────────────────────────────

function renderJobs() {
  const tbody = document.getElementById("jobs-tbody");
  const countEl = document.getElementById("jobCount");
  if (!tbody) return;

  const allJobs = getFilteredJobs();
  const totalPages = Math.ceil(allJobs.length / PAGE_SIZE) || 1;
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * PAGE_SIZE;
  const pageJobs = allJobs.slice(start, start + PAGE_SIZE);

  if (countEl) countEl.textContent = allJobs.length;

  if (pageJobs.length === 0) {
    tbody.innerHTML = `
      <tr><td colspan="8" class="text-center py-12 text-gray-500 dark:text-gray-400">
        <svg class="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 2a10 10 0 100 20 10 10 0 000-20z"/>
        </svg>
        <p class="text-sm font-medium">No jobs found</p>
      </td></tr>`;
    renderPagination(0, 0);
    return;
  }

  tbody.innerHTML = pageJobs.map(job => `
    <tr class="table-row-hover transition-colors">
      <td class="px-4 py-3 text-sm font-mono text-gray-600 dark:text-gray-400">#${job.id}</td>
      <td class="px-4 py-3 text-sm font-medium text-gray-800 dark:text-gray-200 max-w-[200px]">
        <div class="truncate" title="${job.job_title}">${job.job_title}</div>
      </td>
      <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-300 max-w-[150px]">
        <div class="truncate" title="${job.client_name}">${job.client_name}</div>
      </td>
      <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">${job.department}</td>
      <td class="px-4 py-3">${App.getStatusBadge(job.status)}</td>
      <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-300 whitespace-nowrap">${App.formatDate(job.due_date)}</td>
      <td class="px-4 py-3 text-sm font-semibold text-emerald-600 dark:text-emerald-400">${App.formatCurrency(job.prof_fee)}</td>
      <td class="px-4 py-3">
        <div class="flex items-center gap-1.5">
          <a href="view-details.html?id=${job.id}" class="p-1.5 rounded-lg bg-[#e8f5e8] dark:bg-gray-700 text-[#2d5a2d] dark:text-emerald-400 hover:bg-[#d0ead0] dark:hover:bg-gray-600 transition-colors" title="View Details">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
          </a>
          <button onclick="openEditModal(${job.id})" class="p-1.5 rounded-lg bg-[#e8f5e8] dark:bg-[#2d5a2d]/20 text-[#2d5a2d] dark:text-[#63A45E] hover:bg-[#d0ead0] dark:hover:bg-[#2d5a2d]/40 transition-colors" title="Edit">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
          </button>
          <button onclick="deleteJobAction(${job.id})" class="p-1.5 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors" title="Delete">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>
      </td>
    </tr>
  `).join("");

  renderPagination(allJobs.length, totalPages);
}

// ─── Pagination ───────────────────────────────────────────────────────────────

function renderPagination(total, totalPages) {
  const info = document.getElementById("pagination-info");
  const controls = document.getElementById("pagination-controls");
  if (!info || !controls) return;

  const start = (currentPage - 1) * PAGE_SIZE + 1;
  const end = Math.min(currentPage * PAGE_SIZE, total);
  info.textContent = total > 0 ? `Showing ${start}–${end} of ${total} jobs` : "No results";

  if (totalPages <= 1) {
    controls.innerHTML = "";
    return;
  }

  let html = `<button onclick="goToPage(${currentPage - 1})" class="px-3 py-1.5 rounded-lg text-xs font-medium ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 shadow-sm border border-gray-200 dark:border-gray-600'}" ${currentPage === 1 ? 'disabled' : ''}>Prev</button>`;

  for (let p = 1; p <= totalPages; p++) {
    if (totalPages > 7 && p > 2 && p < totalPages - 1 && Math.abs(p - currentPage) > 1) {
      if (p === 3 || p === totalPages - 2) html += `<span class="px-2 text-gray-400">…</span>`;
      continue;
    }
    html += `<button onclick="goToPage(${p})" class="px-3 py-1.5 rounded-lg text-xs font-medium ${p === currentPage ? 'bg-emerald-500 text-white shadow' : 'bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 shadow-sm border border-gray-200 dark:border-gray-600'}">${p}</button>`;
  }

  html += `<button onclick="goToPage(${currentPage + 1})" class="px-3 py-1.5 rounded-lg text-xs font-medium ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 shadow-sm border border-gray-200 dark:border-gray-600'}" ${currentPage === totalPages ? 'disabled' : ''}>Next</button>`;

  controls.innerHTML = html;
}

function goToPage(page) {
  const total = getFilteredJobs().length;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderJobs();
  // Scroll to table top
  document.querySelector("table")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ─── Filter Dropdowns ─────────────────────────────────────────────────────────

function populateFilterDropdowns() {
  const cityEl = document.getElementById("filter-city");
  const deptEl = document.getElementById("filter-dept");

  MockData.CITIES.forEach(c => {
    cityEl?.insertAdjacentHTML("beforeend", `<option>${c}</option>`);
  });
  MockData.DEPARTMENTS.forEach(d => {
    deptEl?.insertAdjacentHTML("beforeend", `<option>${d}</option>`);
  });
}

// ─── Event Bindings ───────────────────────────────────────────────────────────

function bindEvents() {
  // Search with debounce
  let searchTimeout;
  document.getElementById("search-input")?.addEventListener("input", () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => { currentPage = 1; renderJobs(); }, 300);
  });

  // Sort & filter changes
  ["sort-by", "filter-status", "filter-city", "filter-dept"].forEach(id => {
    document.getElementById(id)?.addEventListener("change", () => { currentPage = 1; renderJobs(); });
  });

  // Clear filters
  document.getElementById("clear-filters")?.addEventListener("click", () => {
    document.getElementById("search-input").value = "";
    document.getElementById("filter-status").value = "";
    document.getElementById("filter-city").value = "";
    document.getElementById("filter-dept").value = "";
    document.getElementById("sort-by").value = "newest";
    currentPage = 1;
    renderJobs();
  });

  // Edit form submission
  document.getElementById("editJobForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = parseInt(document.getElementById("edit-job-id").value);
    const updates = {
      job_title: document.getElementById("edit-job-title").value,
      client_name: document.getElementById("edit-client-name").value,
      status: document.getElementById("edit-status").value,
      prof_fee: parseInt(document.getElementById("edit-prof-fee").value) || 0,
      due_date: document.getElementById("edit-due-date").value
    };
    MockData.updateJob(id, updates);
    closeEditModal();
    renderJobs();
    App.showToast("Job updated successfully!", "success");
  });
}

// ─── Edit Modal ───────────────────────────────────────────────────────────────

function openEditModal(jobId) {
  const job = MockData.getJobs().find(j => j.id === jobId);
  if (!job) return;

  document.getElementById("edit-job-id").value = job.id;
  document.getElementById("edit-job-title").value = job.job_title;
  document.getElementById("edit-client-name").value = job.client_name;
  document.getElementById("edit-status").value = job.status;
  document.getElementById("edit-prof-fee").value = job.prof_fee;
  document.getElementById("edit-due-date").value = job.due_date;

  document.getElementById("editJobModal")?.classList.remove("hidden");
}

function closeEditModal() {
  document.getElementById("editJobModal")?.classList.add("hidden");
}

// ─── Delete (Archive) ─────────────────────────────────────────────────────────

async function deleteJobAction(jobId) {
  const job = MockData.getJobs().find(j => j.id === jobId);
  if (!job) return;

  const confirmed = await App.confirm(
    "Move to Archive?",
    `Are you sure you want to archive "${job.job_title}"? You can restore it from the Archive page.`,
    "Archive"
  );

  if (confirmed) {
    MockData.deleteJob(jobId);
    renderJobs();
    App.showToast("Job moved to archive", "success");
  }
}
