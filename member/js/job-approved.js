/**
 * Job Approved — Member Portal
 * Card grid display matching original job-approved.php
 * Shows approved jobs with status badge, members, dates, days remaining
 */
(() => {
  const user = App.getUser();
  if (!user) return;

  const grid = document.getElementById("approved-grid");
  const empty = document.getElementById("approved-empty");
  const paginationEl = document.getElementById("approved-pagination");
  const PAGE_SIZE = 6;
  let currentPage = 1;

  function getJobs() {
    return MockData.getJobsByMemberId(user.userId)
      .filter(j => j.request === "Approved")
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  }

  function getDaysInfo(dueDate) {
    if (!dueDate) return { text: "No due date set", color: "text-gray-500 dark:text-gray-400" };
    const today = new Date(); today.setHours(0,0,0,0);
    const due = new Date(dueDate); due.setHours(0,0,0,0);
    const diff = Math.round((due - today) / 86400000);
    if (diff < 0) return { text: `Overdue by ${Math.abs(diff)} day${Math.abs(diff)!==1?'s':''}`, color: "text-red-600 dark:text-red-400" };
    if (diff === 0) return { text: "Due Today", color: "text-red-600 dark:text-red-400" };
    if (diff <= 7) return { text: `${diff} day${diff!==1?'s':''} remaining`, color: "text-yellow-600 dark:text-yellow-400" };
    return { text: `${diff} day${diff!==1?'s':''} remaining`, color: "text-green-600 dark:text-green-400" };
  }

  function render() {
    const jobs = getJobs();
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
      const days = getDaysInfo(j.due_date);
      const submitted = j.created_at ? new Date(j.created_at).toLocaleDateString("en-US", {month:"short", day:"numeric", year:"numeric"}) : "—";
      const dueFormatted = j.due_date ? new Date(j.due_date).toLocaleDateString("en-US", {month:"short", day:"numeric", year:"numeric"}) : "—";

      // Member badges (max 3 + "+N more")
      let memberBadges = "";
      if (members.length > 0) {
        const shown = members.slice(0, 3);
        memberBadges = shown.map(m =>
          `<span class="inline-block px-2 py-0.5 text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded">${m.firstName} ${m.lastName}</span>`
        ).join("");
        if (members.length > 3) {
          memberBadges += `<span class="inline-block px-2 py-0.5 text-xs bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 rounded">+${members.length - 3} more</span>`;
        }
      } else {
        memberBadges = `<span class="text-xs text-gray-500 dark:text-gray-400">No members assigned</span>`;
      }

      return `
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-200 border border-gray-100 dark:border-gray-700">
          <!-- Status Badge -->
          <div class="flex items-center justify-between mb-3">
            <span class="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
              Approved
            </span>
            <span class="text-xs text-gray-500 dark:text-gray-400">
              ID: ${j.id}
            </span>
          </div>

          <!-- Job Title -->
          <h3 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">${j.job_title}</h3>

          <!-- Client -->
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span class="font-medium">Client:</span> ${j.client_name}
          </p>

          <!-- Department -->
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span class="font-medium">Department:</span> ${j.department}
          </p>

          <!-- Members -->
          <div class="mb-3">
            <p class="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Assigned Members:</p>
            <div class="flex flex-wrap gap-1">${memberBadges}</div>
          </div>

          <!-- Dates -->
          <div class="text-xs text-gray-600 dark:text-gray-400 mb-3 space-y-1">
            <p><span class="font-medium">Submitted:</span> ${submitted}</p>
            <p><span class="font-medium">Due Date:</span> ${dueFormatted}</p>
            <p class="${days.color} font-medium">${days.text}</p>
          </div>

          <!-- Action Button -->
          <a href="view-details.html?id=${j.id}"
            class="block w-full text-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors duration-200">
            View Details
          </a>
        </div>
      `;
    }).join("");

    // Pagination
    if (totalPages > 1) {
      paginationEl?.classList.remove("hidden");
      paginationEl.innerHTML = `
        ${currentPage > 1 ? `<button onclick="approvedPage(${currentPage-1})" class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">Previous</button>` : ""}
        <span class="px-4 py-2 text-sm text-gray-600 dark:text-gray-400">Page ${currentPage} of ${totalPages}</span>
        ${currentPage < totalPages ? `<button onclick="approvedPage(${currentPage+1})" class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">Next</button>` : ""}
      `;
    } else {
      paginationEl?.classList.add("hidden");
    }
  }

  window.approvedPage = function(p) { currentPage = p; render(); window.scrollTo({top: 0, behavior: "smooth"}); };

  render();
})();
