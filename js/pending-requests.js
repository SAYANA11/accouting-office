/**
 * =============================================================================
 * PENDING-REQUESTS.JS — Pending Requests Page Logic
 * =============================================================================
 * Lists jobs with request status "Pending", allows Approve/Reject actions.
 * =============================================================================
 */

document.addEventListener("DOMContentLoaded", renderPendingRequests);

function renderPendingRequests() {
  const container = document.getElementById("pending-container");
  const emptyState = document.getElementById("pending-empty");
  if (!container) return;

  const pending = MockData.getPendingRequests();

  if (pending.length === 0) {
    container.innerHTML = "";
    emptyState?.classList.remove("hidden");
    return;
  }

  emptyState?.classList.add("hidden");

  container.innerHTML = pending.map(job => {
    const members = MockData.getJobMembers(job.id);
    const memberAvatars = members.map(m => {
      const initials = App.getAvatarInitials(m.firstName, m.lastName);
      const color = App.getAvatarColor(m.user_id);
      return `<div class="h-8 w-8 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white text-[10px] font-bold border-2 border-white dark:border-gray-800 -ml-2 first:ml-0" title="${m.firstName} ${m.lastName}">${initials}</div>`;
    }).join("");

    return `
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-5 hover:shadow-xl transition-all duration-300 animate-slideUp">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-2">
              <span class="text-xs font-mono text-gray-400">#${job.id}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">PENDING</span>
            </div>
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-1 truncate">${job.job_title}</h3>
            <div class="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
              <span>Client: <strong>${job.client_name}</strong></span>
              <span>Dept: <strong>${job.department}</strong></span>
              <span>Fee: <strong class="text-emerald-600">${App.formatCurrency(job.prof_fee)}</strong></span>
              <span>Due: <strong>${App.formatDate(job.due_date)}</strong></span>
            </div>
            ${members.length > 0 ? `
              <div class="flex items-center gap-1 mt-3">
                <span class="text-xs text-gray-400 mr-1">Assigned:</span>
                <div class="flex">${memberAvatars}</div>
              </div>
            ` : ""}
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button onclick="approveRequest(${job.id})" class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
              Approve
            </button>
            <button onclick="rejectRequest(${job.id})" class="px-5 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              Reject
            </button>
          </div>
        </div>
      </div>`;
  }).join("");
}

// ─── Actions ──────────────────────────────────────────────────────────────────

async function approveRequest(jobId) {
  const job = MockData.getJobs().find(j => j.id === jobId);
  if (!job) return;

  const confirmed = await App.confirm(
    "Approve Request?",
    `Approve "${job.job_title}" and add it to active jobs?`,
    "Approve"
  );

  if (confirmed) {
    MockData.approveRequest(jobId);
    MockData.addNotification(`Job "${job.job_title}" has been approved`, "completion");
    renderPendingRequests();
    App.showToast("Job approved successfully!", "success");
  }
}

async function rejectRequest(jobId) {
  const job = MockData.getJobs().find(j => j.id === jobId);
  if (!job) return;

  const confirmed = await App.confirm(
    "Reject Request?",
    `Are you sure you want to reject "${job.job_title}"?`,
    "Reject"
  );

  if (confirmed) {
    MockData.rejectRequest(jobId);
    MockData.addNotification(`Job "${job.job_title}" has been rejected`, "warning");
    renderPendingRequests();
    App.showToast("Job rejected", "warning");
  }
}
