/**
 * Monthly Summary — Member Portal
 * Renders stats, charts, and table for the selected month
 */
(() => {
  const user = App.getUser();
  if (!user) return;

  let statusChart = null;
  let deptChart = null;

  // Set default month to current
  const monthInput = document.getElementById("summaryMonth");
  const now = new Date();
  monthInput.value = now.toISOString().slice(0, 7);

  monthInput.addEventListener("change", render);
  render();

  function render() {
    const monthKey = monthInput.value; // "2026-02"
    const allJobs = MockData.getJobsByMemberId(user.userId);
    const jobs = allJobs.filter(j => j.created_at.slice(0, 7) === monthKey && j.request === "Approved");

    renderStats(jobs);
    renderStatusChart(jobs);
    renderDeptChart(jobs);
    renderTable(jobs);
  }

  function renderStats(jobs) {
    const total = jobs.length;
    const completed = jobs.filter(j => j.status === "Completed").length;
    const inProgress = jobs.filter(j => j.status === "In Progress").length;
    const totalFee = jobs.reduce((s, j) => s + (j.prof_fee || 0), 0);

    const cards = [
      { label: "Total Jobs", value: total, color: "from-[#2d5a2d] to-[#63A45E]", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
      { label: "Completed", value: completed, color: "from-emerald-500 to-green-600", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
      { label: "In Progress", value: inProgress, color: "from-blue-500 to-indigo-600", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
      { label: "Total Fees", value: App.formatCurrency(totalFee), color: "from-[#E2A63A] to-amber-600", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" }
    ];

    const container = document.getElementById("summary-stats");
    container.innerHTML = cards.map(c => `
      <div class="bg-white/70 dark:bg-neutral-800/70 backdrop-blur-md rounded-2xl shadow-xl p-5 animate-slideUp">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium">${c.label}</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white mt-1">${c.value}</p>
          </div>
          <div class="w-12 h-12 rounded-full bg-gradient-to-br ${c.color} flex items-center justify-center shadow-lg">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${c.icon}"/></svg>
          </div>
        </div>
      </div>
    `).join("");
  }

  function renderStatusChart(jobs) {
    const ctx = document.getElementById("summaryStatusChart");
    if (statusChart) statusChart.destroy();

    const counts = {
      Completed: jobs.filter(j => j.status === "Completed").length,
      "In Progress": jobs.filter(j => j.status === "In Progress").length,
      Pending: jobs.filter(j => j.status === "Pending").length,
      Delayed: jobs.filter(j => j.status === "Delayed").length
    };

    statusChart = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: Object.keys(counts),
        datasets: [{ data: Object.values(counts), backgroundColor: ["#22c55e", "#3b82f6", "#eab308", "#ef4444"], borderWidth: 2, borderColor: "#fff" }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom", labels: { padding: 16, usePointStyle: true } } } }
    });
  }

  function renderDeptChart(jobs) {
    const ctx = document.getElementById("summaryDeptChart");
    if (deptChart) deptChart.destroy();

    const deptMap = {};
    jobs.forEach(j => { deptMap[j.department] = (deptMap[j.department] || 0) + 1; });
    const labels = Object.keys(deptMap);
    const data = Object.values(deptMap);
    const colors = ["#2d5a2d", "#63A45E", "#6A3B1F", "#E2A63A", "#3b82f6", "#8b5cf6"];

    deptChart = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [{ label: "Jobs", data, backgroundColor: colors.slice(0, labels.length), borderRadius: 8, barThickness: 28 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
    });
  }

  function renderTable(jobs) {
    const tbody = document.getElementById("summary-tbody");
    if (jobs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="text-center py-10 text-gray-400">No jobs found for this month</td></tr>`;
      return;
    }
    tbody.innerHTML = jobs.map(j => `
      <tr class="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
        <td class="py-3 px-4 font-mono text-xs text-gray-500">#${j.id}</td>
        <td class="py-3 px-4 font-medium text-gray-900 dark:text-white">${j.job_title}</td>
        <td class="py-3 px-4 text-gray-600 dark:text-gray-300">${j.client_name}</td>
        <td class="py-3 px-4">${App.getStatusBadge(j.status)}</td>
        <td class="py-3 px-4 text-gray-600 dark:text-gray-300">${App.formatDate(j.due_date)}</td>
        <td class="py-3 px-4 font-semibold text-gray-900 dark:text-white">${App.formatCurrency(j.prof_fee)}</td>
      </tr>
    `).join("");
  }
})();
