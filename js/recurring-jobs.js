/**
 * recurring-jobs.js
 * Manages recurring/scheduled jobs
 */
(function () {
  'use strict';

  function renderRecurringJobs() {
    const allJobs = MockData.getJobs().filter(j => !j.archived);
    
    // Simulate recurring jobs (filter jobs with certain criteria or add recurring flag)
    const recurringJobs = [
      { id: 1, title: 'Monthly Tax Filing', frequency: 'Monthly', nextDue: '2026-03-15', status: 'active' },
      { id: 2, title: 'Quarterly Financial Report', frequency: 'Quarterly', nextDue: '2026-03-31', status: 'active' },
      { id: 3, title: 'Annual License Renewal', frequency: 'Yearly', nextDue: '2026-12-01', status: 'active' },
      { id: 4, title: 'Weekly Status Meeting', frequency: 'Weekly', nextDue: '2026-02-24', status: 'active' },
      { id: 5, title: 'Bi-weekly Payroll Processing', frequency: 'Bi-weekly', nextDue: '2026-02-28', status: 'paused' }
    ];

    const tbody = document.getElementById('recurring-tbody');
    
    if (recurringJobs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="px-6 py-12 text-center text-gray-400 dark:text-gray-500">No recurring jobs configured.</td></tr>`;
      return;
    }

    tbody.innerHTML = recurringJobs.map(job => {
      const statusBadge = job.status === 'active' 
        ? '<span class="px-2 py-1 text-xs font-semibold rounded-lg bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Active</span>'
        : '<span class="px-2 py-1 text-xs font-semibold rounded-lg bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">Paused</span>';

      return `
        <tr class="table-row-hover">
          <td class="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">${job.title}</td>
          <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              ${job.frequency}
            </div>
          </td>
          <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">${App.formatDate(job.nextDue)}</td>
          <td class="px-4 py-3">${statusBadge}</td>
          <td class="px-4 py-3">
            <div class="flex gap-2">
              <button onclick="App.showToast('Edit recurring job — demo only','info')" class="p-1.5 text-[#2d5a2d] hover:bg-[#e8f5e8] dark:hover:bg-[#2d5a2d]/20 rounded-lg transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
              </button>
              <button onclick="App.showToast('${job.status === 'active' ? 'Paused' : 'Resumed'} recurring job','success')" class="p-1.5 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-lg transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </button>
              <button onclick="if(confirm('Delete this recurring job?')){App.showToast('Recurring job deleted','success')}" class="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    MockData.init();
    App.initLayout();
    renderRecurringJobs();
  });
})();
