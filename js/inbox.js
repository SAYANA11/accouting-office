/**
 * inbox.js
 * Displays received file transfers
 */
(function () {
  'use strict';

  function renderInbox() {
    // Simulate inbox messages
    const messages = [
      { id: 1, from: 'John Smith', subject: 'Q4 Financial Report', files: 2, date: '2026-02-15', read: false },
      { id: 2, from: 'Sarah Johnson', subject: 'Project Documentation', files: 1, date: '2026-02-14', read: true },
      { id: 3, from: 'Mike Chen', subject: 'Design Assets', files: 5, date: '2026-02-12', read: true },
      { id: 4, from: 'Emma Davis', subject: 'Contract Review', files: 1, date: '2026-02-10', read: false }
    ];

    const container = document.getElementById('inbox-list');
    
    if (messages.length === 0) {
      container.innerHTML = `<div class="text-center py-16 text-gray-400 dark:text-gray-500">No messages in inbox.</div>`;
      return;
    }

    container.innerHTML = messages.map(msg => `
      <div class="${msg.read ? 'bg-white dark:bg-gray-800' : 'bg-[#e8f5e8] dark:bg-[#2d5a2d]/20'} rounded-2xl shadow-lg border ${msg.read ? 'border-gray-200 dark:border-gray-700' : 'border-[#63A45E] dark:border-[#2d5a2d]'} p-6 transition-all hover:shadow-xl">
        <div class="flex items-start justify-between gap-4">
          <div class="flex items-start gap-4 flex-1">
            <div class="w-10 h-10 rounded-full ${msg.read ? 'bg-gray-200 dark:bg-gray-700' : 'bg-[#2d5a2d]'} flex items-center justify-center text-white font-bold">
              ${msg.from.split(' ').map(n => n[0]).join('')}
            </div>
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-1">
                <h3 class="font-semibold text-gray-900 dark:text-white">${msg.from}</h3>
                ${!msg.read ? '<span class="px-2 py-0.5 text-xs font-bold rounded-full bg-[#2d5a2d] text-white">NEW</span>' : ''}
              </div>
              <p class="text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">${msg.subject}</p>
              <div class="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <div class="flex items-center gap-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/>
                  </svg>
                  ${msg.files} file${msg.files > 1 ? 's' : ''}
                </div>
                <div class="flex items-center gap-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                  ${App.formatDate(msg.date)}
                </div>
              </div>
            </div>
          </div>
          <div class="flex gap-2">
            <button onclick="App.showToast('Viewing files — demo only','info')" class="p-2 text-[#2d5a2d] hover:bg-[#e8f5e8] dark:hover:bg-[#2d5a2d]/20 rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
              </svg>
            </button>
            <button onclick="App.showToast('Message deleted','success')" class="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    MockData.init();
    App.initLayout();
    renderInbox();
  });
})();
