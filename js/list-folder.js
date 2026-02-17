/**
 * list-folder.js
 * Displays jobs grouped by project folders
 */
(function () {
  'use strict';

  function renderFolders() {
    const jobs = MockData.getJobs().filter(j => !j.archived);
    
    // Group jobs by client name (simulating project folders)
    const folders = {};
    jobs.forEach(job => {
      const folder = job.clientName || 'Uncategorized';
      if (!folders[folder]) {
        folders[folder] = [];
      }
      folders[folder].push(job);
    });

    const grid = document.getElementById('folders-grid');
    const folderNames = Object.keys(folders).sort();

    if (folderNames.length === 0) {
      grid.innerHTML = `<div class="col-span-full text-center py-12 text-gray-400 dark:text-gray-500">No project folders found.</div>`;
      return;
    }

    grid.innerHTML = folderNames.map(folder => {
      const count = folders[folder].length;
      const completed = folders[folder].filter(j => j.status === 'completed').length;
      const pending = folders[folder].filter(j => j.status === 'pending').length;
      const ongoing = folders[folder].filter(j => j.status === 'ongoing').length;

      const colorClasses = [
        'from-[#2d5a2d] to-[#63A45E]',
        'from-[#6A3B1F] to-[#8B5A2B]',
        'from-[#63A45E] to-emerald-500',
        'from-[#E2A63A] to-amber-500',
        'from-[#2d5a2d] to-emerald-600',
        'from-[#6A3B1F] to-[#E2A63A]'
      ];
      const randomColor = colorClasses[Math.floor(Math.random() * colorClasses.length)];

      return `
        <a href="jobs.html" class="group block bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div class="p-6">
            <div class="w-14 h-14 rounded-xl bg-gradient-to-br ${randomColor} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 5h6l2 3h10v11H3V5z"/>
              </svg>
            </div>
            <h3 class="font-bold text-lg text-gray-900 dark:text-white mb-2 group-hover:text-[#2d5a2d] dark:group-hover:text-[#63A45E] transition-colors">
              ${folder}
            </h3>
            <p class="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">${count} <span class="text-sm font-normal text-gray-500 dark:text-gray-400">jobs</span></p>
            
            <div class="space-y-2 text-sm">
              <div class="flex items-center justify-between">
                <span class="text-gray-600 dark:text-gray-400">Completed</span>
                <span class="font-semibold text-green-600 dark:text-green-400">${completed}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-gray-600 dark:text-gray-400">Ongoing</span>
                <span class="font-semibold text-[#63A45E] dark:text-emerald-400">${ongoing}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-gray-600 dark:text-gray-400">Pending</span>
                <span class="font-semibold text-yellow-600 dark:text-yellow-400">${pending}</span>
              </div>
            </div>
          </div>
          <div class="px-6 py-3 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
            <span class="text-sm font-medium text-[#2d5a2d] dark:text-[#63A45E] group-hover:underline">View Jobs →</span>
          </div>
        </a>
      `;
    }).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    MockData.init();
    App.initLayout();
    renderFolders();
  });
})();
