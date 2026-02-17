/**
 * =============================================================================
 * ARCHIVE.JS — Archive Page Logic
 * =============================================================================
 * Displays deleted/archived jobs with restore and permanent delete options.
 * =============================================================================
 */

document.addEventListener("DOMContentLoaded", renderArchive);

function renderArchive() {
  const tbody = document.getElementById("archive-tbody");
  const emptyState = document.getElementById("archive-empty");
  if (!tbody) return;

  const archived = MockData.getArchivedJobs();

  if (archived.length === 0) {
    tbody.innerHTML = "";
    emptyState?.classList.remove("hidden");
    document.querySelector("table")?.classList.add("hidden");
    return;
  }

  emptyState?.classList.add("hidden");
  document.querySelector("table")?.classList.remove("hidden");

  tbody.innerHTML = archived.map(job => `
    <tr class="table-row-hover transition-colors">
      <td class="px-4 py-3 text-sm font-mono text-gray-500">#${job.id}</td>
      <td class="px-4 py-3 text-sm font-medium text-gray-800 dark:text-gray-200 max-w-[200px]">
        <div class="truncate line-through opacity-70" title="${job.job_title}">${job.job_title}</div>
      </td>
      <td class="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">${job.client_name}</td>
      <td class="px-4 py-3">${App.getStatusBadge(job.status)}</td>
      <td class="px-4 py-3">
        <div class="flex items-center gap-2">
          <button onclick="restoreJobAction(${job.id})" class="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs px-3 py-1.5 rounded-lg transition-colors font-medium">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
            Restore
          </button>
          <button onclick="permanentDeleteAction(${job.id})" class="inline-flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1.5 rounded-lg transition-colors font-medium">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            Delete
          </button>
        </div>
      </td>
    </tr>
  `).join("");
}

async function restoreJobAction(jobId) {
  const confirmed = await App.confirm(
    "Restore Job?",
    "This job will be moved back to the active list.",
    "Restore"
  );
  if (confirmed) {
    MockData.restoreJob(jobId);
    renderArchive();
    App.showToast("Job restored successfully!", "success");
  }
}

async function permanentDeleteAction(jobId) {
  const confirmed = await App.confirm(
    "Permanently Delete?",
    "This action cannot be undone. The job will be permanently removed.",
    "Delete Forever"
  );
  if (confirmed) {
    // Actually remove from array
    let jobs = MockData.getJobs();
    jobs = jobs.filter(j => j.id !== jobId);
    MockData.saveJobs(jobs);
    renderArchive();
    App.showToast("Job permanently deleted", "error");
  }
}
