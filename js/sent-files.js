/**
 * sent-files.js
 * Shows history of files sent to others
 */
(function () {
  'use strict';

  function renderHistory() {
    const history = [
      { subject: 'Monthly Tax Report', recipient: 'Sarah Johnson', files: 2, date: '2026-02-16', status: 'delivered' },
      { subject: 'Updated Contract', recipient: 'Mike Chen', files: 1, date: '2026-02-15', status: 'delivered' },
      { subject: 'Design Mockups', recipient: 'Emma Davis', files: 4, date: '2026-02-13', status: 'pending' },
      { subject: 'Financial Statement', recipient: 'John Smith', files: 1, date: '2026-02-11', status: 'delivered' },
      { subject: 'Project Documentation', recipient: 'Lisa Brown', files: 3, date: '2026-02-09', status: 'delivered' }
    ];

    const tbody = document.getElementById('history-tbody');

    if (history.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="px-6 py-12 text-center text-gray-400 dark:text-gray-500">No files sent yet.</td></tr>`;
      return;
    }

    tbody.innerHTML = history.map(item => {
      const statusBadge = item.status === 'delivered'
        ? '<span class="px-2 py-1 text-xs font-semibold rounded-lg bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Delivered</span>'
        : '<span class="px-2 py-1 text-xs font-semibold rounded-lg bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">Pending</span>';

      return `
        <tr class="table-row-hover">
          <td class="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">${item.subject}</td>
          <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">${item.recipient}</td>
          <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
            <div class="flex items-center gap-1">
              <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/>
              </svg>
              ${item.files} file${item.files > 1 ? 's' : ''}
            </div>
          </td>
          <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">${App.formatDate(item.date)}</td>
          <td class="px-4 py-3">${statusBadge}</td>
        </tr>
      `;
    }).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    MockData.init();
    App.initLayout();
    renderHistory();
  });
})();
