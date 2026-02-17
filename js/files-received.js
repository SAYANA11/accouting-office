/**
 * files-received.js
 * Lists all files received through file transfer
 */
(function () {
  'use strict';

  function renderFiles() {
    const files = [
      { name: 'Q4_Report.pdf', sender: 'John Smith', size: '2.4 MB', date: '2026-02-15', type: 'pdf' },
      { name: 'Project_Plan.docx', sender: 'Sarah Johnson', size: '856 KB', date: '2026-02-14', type: 'doc' },
      { name: 'Budget_2026.xlsx', sender: 'Mike Chen', size: '3.1 MB', date: '2026-02-13', type: 'xls' },
      { name: 'Logo_Design.png', sender: 'Emma Davis', size: '1.2 MB', date: '2026-02-12', type: 'img' },
      { name: 'Contract_Draft.pdf', sender: 'Lisa Brown', size: '645 KB', date: '2026-02-10', type: 'pdf' }
    ];

    const tbody = document.getElementById('files-tbody');

    if (files.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="px-6 py-12 text-center text-gray-400 dark:text-gray-500">No files received yet.</td></tr>`;
      return;
    }

    tbody.innerHTML = files.map(file => {
      const icons = {
        pdf: '<svg class="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path d="M4 18h12V6h-4V2H4v16zm8-14l4 4h-4V4z"/></svg>',
        doc: '<svg class="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path d="M4 18h12V6h-4V2H4v16zm8-14l4 4h-4V4z"/></svg>',
        xls: '<svg class="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M4 18h12V6h-4V2H4v16zm8-14l4 4h-4V4z"/></svg>',
        img: '<svg class="w-5 h-5 text-purple-500" fill="currentColor" viewBox="0 0 20 20"><path d="M4 18h12V6h-4V2H4v16zm8-14l4 4h-4V4z"/></svg>'
      };

      return `
        <tr class="table-row-hover">
          <td class="px-4 py-3">
            <div class="flex items-center gap-3">
              ${icons[file.type]}
              <span class="text-sm font-medium text-gray-900 dark:text-white">${file.name}</span>
            </div>
          </td>
          <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">${file.sender}</td>
          <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">${file.size}</td>
          <td class="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">${App.formatDate(file.date)}</td>
          <td class="px-4 py-3">
            <button onclick="App.showToast('Downloading ${file.name}...','info')" class="p-1.5 text-[#2d5a2d] hover:bg-[#e8f5e8] dark:hover:bg-[#2d5a2d]/20 rounded-lg transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
              </svg>
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    MockData.init();
    App.initLayout();
    renderFiles();
  });
})();
