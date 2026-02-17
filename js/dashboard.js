/**
 * =============================================================================
 * DASHBOARD.JS — Dashboard Page Logic
 * =============================================================================
 * Renders summary cards, doughnut chart, trend chart, and upcoming deadlines.
 * Supports date filtering for statistics.
 * =============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  renderSummaryCards();
  renderDeadlines();
  renderStatusChart();
  renderTrendChart();
  initDateFilter();
});

// ─── Summary Cards ────────────────────────────────────────────────────────────

function renderSummaryCards(from, to) {
  const stats = MockData.getDashboardStats(from, to);
  const container = document.getElementById("summary-cards");
  if (!container) return;

  const cards = [
    { label: "Total Jobs", value: stats.totalProjects, color: "[#2d5a2d]", bgColor: "bg-[#e8f5e8]", darkBg: "dark:bg-[#2d5a2d]/30", textColor: "text-[#2d5a2d]", darkText: "dark:text-[#63A45E]", icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>` },
    { label: "Completed Jobs", value: stats.completedProjects, color: "[#63A45E]", bgColor: "bg-[#e8f5e8]", darkBg: "dark:bg-[#63A45E]/30", textColor: "text-[#63A45E]", darkText: "dark:text-emerald-400", icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>` },
    { label: "Pending Jobs", value: stats.pendingProjects, color: "[#E2A63A]", bgColor: "bg-[#FEF3E2]", darkBg: "dark:bg-[#E2A63A]/30", textColor: "text-[#E2A63A]", darkText: "dark:text-amber-400", icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3M12 2a10 10 0 100 20 10 10 0 000-20z"/>` },
    { label: "Total Clients", value: stats.totalClients, color: "[#6A3B1F]", bgColor: "bg-[#F5EDE4]", darkBg: "dark:bg-[#6A3B1F]/30", textColor: "text-[#6A3B1F]", darkText: "dark:text-amber-300", icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M17 21v-2a4 4 0 00-3-3.87M9 21v-2a4 4 0 013-3.87m3-4a4 4 0 11-8 0 4 4 0 018 0z"/>` },
    { label: "Delayed Jobs", value: stats.delayedProjects, color: "red", bgColor: "bg-red-100", darkBg: "dark:bg-red-900/30", textColor: "text-red-600", darkText: "dark:text-red-400", icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>` }
  ];

  container.innerHTML = cards.map((card, i) => `
    <div class="bg-white/80 dark:bg-neutral-800/70 backdrop-blur-md rounded-2xl shadow-xl p-6 flex items-center justify-between transition-transform duration-300 hover:scale-[1.03] hover:shadow-2xl animate-slideUp" style="animation-delay:${i * 60}ms">
      <div>
        <p class="text-sm text-gray-500 dark:text-gray-400">${card.label} <span class="text-xs">(This Month)</span></p>
        <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100">${card.value}</h2>
      </div>
      <div class="p-4 ${card.bgColor} ${card.darkBg} rounded-full flex items-center justify-center">
        <svg class="h-8 w-8 ${card.textColor} ${card.darkText}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${card.icon}</svg>
      </div>
    </div>`).join("");
}

// ─── Upcoming Deadlines ───────────────────────────────────────────────────────

function renderDeadlines() {
  const container = document.getElementById("deadlines-container");
  if (!container) return;

  const deadlines = MockData.getUpcomingDeadlines();

  if (deadlines.length === 0) {
    container.innerHTML = `
      <div class="text-center py-8 text-gray-500 dark:text-gray-400">
        <svg class="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
        </svg>
        <p class="text-sm font-medium">No upcoming deadlines</p>
      </div>`;
    return;
  }

  container.innerHTML = `
    <table class="w-full text-xs border-separate border-spacing-0">
      <thead class="bg-gray-50 dark:bg-neutral-900 sticky top-0 z-10">
        <tr class="text-left text-gray-500 dark:text-gray-400">
          <th class="py-2.5 px-3 rounded-tl-xl font-semibold text-[11px] uppercase tracking-wider">Job Title</th>
          <th class="py-2.5 px-3 font-semibold text-[11px] uppercase tracking-wider">Client</th>
          <th class="py-2.5 px-3 font-semibold text-[11px] uppercase tracking-wider">Due Date</th>
          <th class="py-2.5 px-3 font-semibold text-[11px] uppercase tracking-wider">Status</th>
          <th class="py-2.5 px-3 rounded-tr-xl font-semibold text-[11px] uppercase tracking-wider">Actions</th>
        </tr>
      </thead>
      <tbody>
        ${deadlines.map(job => `
          <tr class="border-b border-gray-100 dark:border-neutral-700 table-row-hover">
            <td class="py-2.5 px-3 font-medium text-gray-700 dark:text-gray-200 max-w-[160px]">
              <div class="truncate" title="${job.job_title}">${job.job_title}</div>
            </td>
            <td class="py-2.5 px-3 text-gray-500 dark:text-gray-300 max-w-[140px]">
              <div class="truncate" title="${job.client_name}">${job.client_name}</div>
            </td>
            <td class="py-2.5 px-3 text-gray-500 dark:text-gray-300 whitespace-nowrap">${App.formatDate(job.due_date)}</td>
            <td class="py-2.5 px-3">${App.getStatusBadge(job.status)}</td>
            <td class="py-2.5 px-3">
              <div class="flex items-center gap-2">
                <button onclick="viewJobDetail(${job.id})" class="inline-flex items-center gap-1 bg-[#2d5a2d] hover:bg-[#3d6b3d] text-white text-[11px] px-2.5 py-1.5 rounded transition-colors font-medium">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                  View
                </button>
                <button onclick="viewMembers(${job.id}, '${job.job_title.replace(/'/g, "\\'")}')" class="inline-flex items-center gap-1 bg-[#6A3B1F] hover:bg-[#8B5A2B] text-white text-[11px] px-2.5 py-1.5 rounded transition-colors font-medium">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  Members
                </button>
              </div>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>`;
}

// ─── Status Distribution Chart (Doughnut) ─────────────────────────────────────

let statusChartInstance = null;

function renderStatusChart(from, to) {
  const stats = MockData.getDashboardStats(from, to);
  const ctx = document.getElementById("statusChart")?.getContext("2d");
  if (!ctx) return;

  const isDark = document.documentElement.classList.contains("dark");
  const data = [stats.completedProjects, stats.inProgressProjects, stats.pendingProjects, stats.delayedProjects];

  if (statusChartInstance) statusChartInstance.destroy();

  statusChartInstance = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Completed", "In Progress", "Pending", "Delayed"],
      datasets: [{
        data,
        backgroundColor: ["#10b981", "#3b82f6", "#f59e0b", "#ef4444"],
        borderColor: isDark ? "#1f2937" : "#ffffff",
        borderWidth: 3,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "60%",
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: isDark ? "#d1d5db" : "#374151",
            padding: 16,
            usePointStyle: true,
            pointStyle: "circle",
            font: { size: 12, weight: "600" }
          }
        },
        tooltip: {
          backgroundColor: isDark ? "rgba(0,0,0,0.9)" : "rgba(255,255,255,0.95)",
          titleColor: isDark ? "#fff" : "#111",
          bodyColor: isDark ? "#d1d5db" : "#374151",
          borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
          borderWidth: 1,
          cornerRadius: 12,
          padding: 12
        }
      }
    }
  });
}

// ─── Trend Chart (Line) ───────────────────────────────────────────────────────

let trendChartInstance = null;

function renderTrendChart() {
  const ctx = document.getElementById("trendChart")?.getContext("2d");
  if (!ctx) return;

  const { labels, counts, fees } = MockData.getMonthlyTrend();
  const isDark = document.documentElement.classList.contains("dark");

  const jobsGradient = ctx.createLinearGradient(0, 0, 0, 400);
  jobsGradient.addColorStop(0, "rgba(16,185,129,0.25)");
  jobsGradient.addColorStop(1, "rgba(16,185,129,0)");

  const feeGradient = ctx.createLinearGradient(0, 0, 0, 400);
  feeGradient.addColorStop(0, "rgba(59,130,246,0.25)");
  feeGradient.addColorStop(1, "rgba(59,130,246,0)");

  if (trendChartInstance) trendChartInstance.destroy();

  trendChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Jobs Created",
          data: counts,
          borderColor: "#10b981",
          backgroundColor: jobsGradient,
          fill: true, tension: 0.4, borderWidth: 2,
          pointRadius: 4, pointHoverRadius: 6,
          pointBackgroundColor: "#10b981",
          pointBorderColor: isDark ? "#1f2937" : "#fff",
          pointBorderWidth: 2, yAxisID: "y"
        },
        {
          label: "Total Prof Fee",
          data: fees,
          borderColor: "#3b82f6",
          backgroundColor: feeGradient,
          fill: true, tension: 0.4, borderWidth: 2,
          pointRadius: 4, pointHoverRadius: 6,
          pointBackgroundColor: "#3b82f6",
          pointBorderColor: isDark ? "#1f2937" : "#fff",
          pointBorderWidth: 2, yAxisID: "yFee"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          labels: {
            color: isDark ? "#fff" : "#1f2937",
            font: { weight: "600", size: 13 },
            padding: 20, usePointStyle: true, pointStyle: "circle"
          }
        },
        tooltip: {
          backgroundColor: isDark ? "rgba(0,0,0,0.9)" : "rgba(255,255,255,0.95)",
          titleColor: isDark ? "#fff" : "#111",
          bodyColor: isDark ? "#d1d5db" : "#374151",
          borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
          borderWidth: 1, cornerRadius: 12, padding: 14,
          callbacks: {
            label: (ctx) => {
              if (ctx.dataset.label === "Total Prof Fee") return `  Prof Fee: ₱${ctx.raw.toLocaleString()}`;
              return `  Jobs: ${ctx.raw}`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { color: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)" },
          ticks: { color: isDark ? "#9ca3af" : "#6b7280", font: { weight: "600" } }
        },
        y: {
          position: "left",
          beginAtZero: true,
          grid: { color: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)" },
          ticks: { color: isDark ? "#9ca3af" : "#6b7280", stepSize: 1 },
          title: { display: true, text: "Jobs", color: "#10b981", font: { weight: "bold" } }
        },
        yFee: {
          position: "right",
          beginAtZero: true,
          grid: { display: false },
          ticks: {
            color: isDark ? "#9ca3af" : "#6b7280",
            callback: v => "₱" + (v / 1000) + "k"
          },
          title: { display: true, text: "Prof Fee", color: "#3b82f6", font: { weight: "bold" } }
        }
      }
    }
  });
}

// ─── Date Filter ──────────────────────────────────────────────────────────────

function initDateFilter() {
  const from = document.getElementById("dashboardFromDate");
  const to = document.getElementById("dashboardToDate");
  const reset = document.getElementById("resetDashboardDates");

  // Default to current month
  const now = new Date();
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
  if (from) from.value = firstDay;
  if (to) to.value = lastDay;

  function applyFilter() {
    if (from?.value && to?.value) {
      renderSummaryCards(from.value, to.value);
      renderStatusChart(from.value, to.value);
    }
  }

  from?.addEventListener("change", applyFilter);
  to?.addEventListener("change", applyFilter);
  reset?.addEventListener("click", () => {
    if (from) from.value = firstDay;
    if (to) to.value = lastDay;
    renderSummaryCards();
    renderStatusChart();
  });
}

// ─── View Job Detail ────────────────────────────────────────────────────────

function viewJobDetail(jobId) {
  window.location.href = `view-details.html?id=${jobId}`;
}

// ─── View Members Modal ───────────────────────────────────────────────────────

function viewMembers(jobId, jobTitle) {
  const modal = document.getElementById("membersModal");
  const title = document.getElementById("modalJobTitle");
  const list = document.getElementById("membersList");

  if (!modal) return;
  title.textContent = jobTitle;
  modal.classList.remove("hidden");

  const members = MockData.getJobMembers(jobId);
  if (members.length === 0) {
    list.innerHTML = `<p class="text-center py-8 text-gray-500 dark:text-gray-400">No members assigned</p>`;
    return;
  }

  list.innerHTML = members.map(m => {
    const initials = App.getAvatarInitials(m.firstName, m.lastName);
    const color = App.getAvatarColor(m.user_id);
    return `
      <div class="flex items-center gap-4 p-3 rounded-xl hover:bg-white dark:hover:bg-gray-800 transition-colors mb-2">
        <div class="h-11 w-11 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold text-sm shrink-0">${initials}</div>
        <div class="flex-1 min-w-0">
          <p class="font-semibold text-gray-900 dark:text-white text-sm">${m.firstName} ${m.lastName}</p>
          <p class="text-xs text-gray-500 dark:text-gray-400">@${m.username}</p>
        </div>
        <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold ${m.badge_class}">${m.performance_label}</span>
      </div>`;
  }).join("");
}

function closeMembersModal() {
  document.getElementById("membersModal")?.classList.add("hidden");
}
