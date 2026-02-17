/**
 * monthly-summary.js
 * Displays aggregated job statistics for a selected month.
 */
(function () {
  'use strict';

  /* ── helpers ─────────────────────────────────────────── */
  function getMonthRange(monthStr) {
    // monthStr = "2025-06"
    const [y, m] = monthStr.split('-').map(Number);
    const from = new Date(y, m - 1, 1);
    const to = new Date(y, m, 0, 23, 59, 59, 999);
    return { from, to };
  }

  function jobInRange(job, from, to) {
    const d = new Date(job.dateCreated || job.dueDate);
    return d >= from && d <= to;
  }

  /* ── charts ──────────────────────────────────────────── */
  let statusChart = null;
  let deptChart = null;

  function renderStatusChart(jobs) {
    const ctx = document.getElementById('summaryStatusChart').getContext('2d');
    const counts = { pending: 0, ongoing: 0, completed: 0, cancelled: 0 };
    jobs.forEach(j => { if (counts[j.status] !== undefined) counts[j.status]++; });

    if (statusChart) statusChart.destroy();
    statusChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Pending', 'Ongoing', 'Completed', 'Cancelled'],
        datasets: [{
          data: Object.values(counts),
          backgroundColor: ['#FBBF24', '#3B82F6', '#10B981', '#EF4444'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true, color: document.documentElement.classList.contains('dark') ? '#d1d5db' : '#374151' } }
        }
      }
    });
  }

  function renderDeptChart(jobs) {
    const ctx = document.getElementById('summaryDeptChart').getContext('2d');
    const deptMap = {};
    jobs.forEach(j => {
      const dept = j.department || 'Unknown';
      deptMap[dept] = (deptMap[dept] || 0) + 1;
    });
    const labels = Object.keys(deptMap);
    const data = Object.values(deptMap);
    const colors = ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#EF4444', '#14B8A6'];

    if (deptChart) deptChart.destroy();
    deptChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Jobs',
          data,
          backgroundColor: labels.map((_, i) => colors[i % colors.length]),
          borderRadius: 8,
          maxBarThickness: 48
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, ticks: { stepSize: 1, color: document.documentElement.classList.contains('dark') ? '#d1d5db' : '#374151' }, grid: { color: 'rgba(107,114,128,0.15)' } },
          x: { ticks: { color: document.documentElement.classList.contains('dark') ? '#d1d5db' : '#374151' }, grid: { display: false } }
        },
        plugins: { legend: { display: false } }
      }
    });
  }

  /* ── stat cards ──────────────────────────────────────── */
  function renderStats(jobs) {
    const total = jobs.length;
    const completed = jobs.filter(j => j.status === 'completed').length;
    const pending = jobs.filter(j => j.status === 'pending').length;
    const revenue = jobs.reduce((s, j) => s + (j.profFee || 0), 0);

    const cards = [
      { label: 'Total Jobs', value: total, icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/>', gradient: 'from-[#2d5a2d] to-[#63A45E]' },
      { label: 'Completed', value: completed, icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>', gradient: 'from-[#63A45E] to-emerald-500' },
      { label: 'Pending', value: pending, icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>', gradient: 'from-[#E2A63A] to-yellow-500' },
      { label: 'Revenue', value: '₱' + revenue.toLocaleString(), icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z"/>', gradient: 'from-[#6A3B1F] to-[#8B5A2B]' }
    ];

    document.getElementById('summary-stats').innerHTML = cards.map(c => `
      <div class="bg-white/80 dark:bg-neutral-800/70 backdrop-blur-md rounded-2xl shadow-xl p-6 animate-fadeIn">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center shadow-lg flex-shrink-0">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">${c.icon}</svg>
          </div>
          <div>
            <p class="text-sm text-gray-500 dark:text-gray-400">${c.label}</p>
            <p class="text-2xl font-bold text-gray-900 dark:text-white">${c.value}</p>
          </div>
        </div>
      </div>`).join('');
  }

  /* ── table ───────────────────────────────────────────── */
  function renderTable(jobs) {
    const tbody = document.getElementById('summary-tbody');
    if (!jobs.length) {
      tbody.innerHTML = `<tr><td colspan="5" class="px-6 py-10 text-center text-gray-400 dark:text-gray-500">No jobs found for this month.</td></tr>`;
      return;
    }
    tbody.innerHTML = jobs.map(j => `
      <tr class="table-row-hover">
        <td class="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">${j.title}</td>
        <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">${j.clientName || '-'}</td>
        <td class="px-4 py-3">${App.getStatusBadge(j.status)}</td>
        <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">₱${(j.profFee || 0).toLocaleString()}</td>
        <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">${j.dueDate ? App.formatDate(j.dueDate) : '-'}</td>
      </tr>
    `).join('');
  }

  /* ── main render ─────────────────────────────────────── */
  function render() {
    const monthInput = document.getElementById('summaryMonth');
    const { from, to } = getMonthRange(monthInput.value);
    const allJobs = MockData.getJobs().filter(j => !j.archived);
    const jobs = allJobs.filter(j => jobInRange(j, from, to));

    renderStats(jobs);
    renderStatusChart(jobs);
    renderDeptChart(jobs);
    renderTable(jobs);
  }

  /* ── init ─────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    MockData.init();
    App.initLayout();

    // Default to current month
    const now = new Date();
    const monthInput = document.getElementById('summaryMonth');
    monthInput.value = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');

    monthInput.addEventListener('change', render);
    render();
  });
})();
