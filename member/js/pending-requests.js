/**
 * Pending Requests — Member Portal
 * Shows member's jobs with request status "Pending"
 */
(() => {
  const user = App.getUser();
  if (!user) return;

  const container = document.getElementById("pending-list");
  const empty = document.getElementById("pending-empty");

  function render() {
    const jobs = MockData.getJobsByMemberId(user.userId).filter(j => j.request === "Pending");

    if (jobs.length === 0) {
      container.innerHTML = "";
      empty?.classList.remove("hidden");
      return;
    }
    empty?.classList.add("hidden");

    container.innerHTML = jobs.map(j => `
      <div class="bg-white/70 dark:bg-neutral-800/70 backdrop-blur-md rounded-2xl shadow-xl p-5 animate-slideUp hover:shadow-2xl transition-shadow">
        <div class="flex items-start justify-between mb-3">
          <div>
            <span class="text-xs text-gray-400 font-mono">#${j.id}</span>
            <h3 class="font-semibold text-gray-900 dark:text-white text-sm mt-0.5">${j.job_title}</h3>
          </div>
          <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">Pending</span>
        </div>
        <div class="space-y-1.5 text-xs text-gray-500 dark:text-gray-400">
          <p><span class="font-medium text-gray-700 dark:text-gray-300">Client:</span> ${j.client_name}</p>
          <p><span class="font-medium text-gray-700 dark:text-gray-300">Department:</span> ${j.department}</p>
          <p><span class="font-medium text-gray-700 dark:text-gray-300">Due:</span> ${App.formatDate(j.due_date)}</p>
          <p><span class="font-medium text-gray-700 dark:text-gray-300">Fee:</span> ${App.formatCurrency(j.prof_fee)}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <span class="text-xs text-gray-400">Submitted ${App.formatDate(j.created_at)}</span>
          <a href="view-details.html?id=${j.id}" class="text-xs font-medium text-[#2d5a2d] dark:text-emerald-400 hover:underline">View Details →</a>
        </div>
      </div>
    `).join("");
  }

  render();
})();
