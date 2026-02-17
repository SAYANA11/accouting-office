/**
 * Archive — Member Portal
 * Shows deleted jobs with restore action
 */
(() => {
  const user = App.getUser();
  if (!user) return;

  const tbody = document.getElementById("archive-tbody");
  const empty = document.getElementById("archive-empty");

  function render() {
    const jobs = MockData.getArchivedJobs().filter(j => j.assigned_members.includes(user.userId));

    if (jobs.length === 0) {
      tbody.innerHTML = "";
      empty?.classList.remove("hidden");
      return;
    }
    empty?.classList.add("hidden");

    tbody.innerHTML = jobs.map(j => `
      <tr class="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
        <td class="py-3 px-4 font-mono text-xs text-gray-500">#${j.id}</td>
        <td class="py-3 px-4 font-medium text-gray-900 dark:text-white">${j.job_title}</td>
        <td class="py-3 px-4 text-gray-600 dark:text-gray-300">${j.client_name}</td>
        <td class="py-3 px-4">${App.getStatusBadge(j.status)}</td>
        <td class="py-3 px-4 text-gray-600 dark:text-gray-300">${App.formatDate(j.created_at)}</td>
        <td class="py-3 px-4 text-right">
          <button onclick="restoreJob(${j.id})" class="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
            Restore
          </button>
        </td>
      </tr>
    `).join("");
  }

  window.restoreJob = async function(id) {
    const ok = await App.confirm("Restore Job", "Are you sure you want to restore this job from the archive?", "Restore");
    if (!ok) return;
    MockData.restoreJob(id);
    App.showToast("Job restored successfully", "success");
    render();
  };

  render();
})();
