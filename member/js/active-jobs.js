/**
 * Active Jobs — Member Portal
 * Card grid display matching original listJobs.php
 * Shows In Progress / Delayed jobs with progress bar, members, due dates
 */
(() => {
  const user = App.getUser();
  if (!user) return;

  const grid = document.getElementById("active-grid");
  const empty = document.getElementById("active-empty");
  const paginationEl = document.getElementById("active-pagination");
  const searchInput = document.getElementById("active-search");
  const PAGE_SIZE = 6;
  let currentPage = 1;

  function getJobs() {
    return MockData.getJobsByMemberId(user.userId)
      .filter(j => (j.status === "In Progress" || j.status === "Delayed") && j.request === "Approved");
  }

  function getProgress(jobId) {
    const steps = MockData.getStepsByJobId(jobId);
    if (steps.length === 0) return 0;
    const completed = steps.filter(s => s.step_status === "Completed").length;
    return Math.round((completed / steps.length) * 100);
  }

  function getDaysInfo(dueDate) {
    if (!dueDate) return { text: "No due date", color: "text-gray-500 dark:text-gray-400" };
    const today = new Date(); today.setHours(0,0,0,0);
    const due = new Date(dueDate); due.setHours(0,0,0,0);
    const diff = Math.round((due - today) / 86400000);
    if (diff < 0) return { text: `${Math.abs(diff)} day${Math.abs(diff)!==1?'s':''} overdue`, color: "text-red-600 dark:text-red-400" };
    if (diff === 0) return { text: "Due Today", color: "text-red-600 dark:text-red-400" };
    if (diff <= 7) return { text: `${diff} day${diff!==1?'s':''} remaining`, color: "text-yellow-600 dark:text-yellow-400" };
    return { text: `${diff} day${diff!==1?'s':''} remaining`, color: "text-green-600 dark:text-green-400" };
  }

  function render() {
    let jobs = getJobs();

    // Search filter
    const q = (searchInput?.value || "").trim().toLowerCase();
    if (q) {
      jobs = jobs.filter(j =>
        j.job_title.toLowerCase().includes(q) ||
        j.client_name.toLowerCase().includes(q) ||
        (j.description || "").toLowerCase().includes(q)
      );
    }

    const totalPages = Math.ceil(jobs.length / PAGE_SIZE);
    if (currentPage > totalPages) currentPage = totalPages || 1;
    const paged = jobs.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

    if (paged.length === 0) {
      grid.innerHTML = "";
      empty?.classList.remove("hidden");
      paginationEl?.classList.add("hidden");
      return;
    }
    empty?.classList.add("hidden");

    grid.innerHTML = paged.map(j => {
      const members = MockData.getJobMembers(j.id);
      const progress = getProgress(j.id);
      const barColor = progress === 100 ? "bg-green-500" : progress >= 50 ? "bg-yellow-500" : "bg-blue-500";
      const days = getDaysInfo(j.due_date);
      const dueFormatted = j.due_date ? new Date(j.due_date).toLocaleDateString("en-US", {month:"long", day:"numeric", year:"numeric"}) : "—";

      const memberBadges = members.length > 0
        ? members.map(m => `<span class="bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 text-xs font-medium px-2 py-1 rounded-full">${m.firstName} ${m.lastName}</span>`).join("")
        : `<span class="text-gray-500 dark:text-gray-400 text-sm">No members assigned yet.</span>`;

      return `
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-200 border border-gray-100 dark:border-gray-700">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">${j.job_title}</h2>

          <p class="text-sm text-gray-600 dark:text-gray-400 mb-2"><b>Members:</b></p>
          <div class="flex flex-wrap gap-2 mb-2">${memberBadges}</div>

          <p class="text-sm text-gray-600 dark:text-gray-400 mb-1"><b>Client Name:</b>
            <span class="font-medium">${j.client_name}</span>
          </p>

          <p class="text-sm text-gray-600 dark:text-gray-400 mb-1"><b>Due:</b> ${dueFormatted}</p>
          <p class="text-sm font-semibold ${days.color} mb-3">${days.text}</p>

          <p class="text-sm text-gray-700 dark:text-gray-300 mb-3 line-clamp-3">${j.notes || "No description available."}</p>

          <!-- Progress Bar -->
          <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-1">
            <div class="${barColor} h-3 rounded-full transition-all duration-500" style="width:${progress}%"></div>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">Progress: ${progress}%</p>

          <a href="view-details.html?id=${j.id}"
            class="block w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded-lg text-center transition-all duration-200">
            View Details
          </a>
        </div>
      `;
    }).join("");

    // Pagination
    if (totalPages > 1) {
      paginationEl?.classList.remove("hidden");
      paginationEl.innerHTML = `
        ${currentPage > 1 ? `<button onclick="activeJobsPage(${currentPage-1})" class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-neutral-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">Previous</button>` : ""}
        <span class="px-4 py-2 text-sm text-gray-600 dark:text-gray-400">Page ${currentPage} of ${totalPages}</span>
        ${currentPage < totalPages ? `<button onclick="activeJobsPage(${currentPage+1})" class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-neutral-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">Next</button>` : ""}
      `;
    } else {
      paginationEl?.classList.add("hidden");
    }
  }

  window.activeJobsPage = function(p) { currentPage = p; render(); window.scrollTo({top: 0, behavior: "smooth"}); };

  searchInput?.addEventListener("input", () => { currentPage = 1; render(); });

  render();
})();
