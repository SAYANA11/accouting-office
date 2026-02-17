/**
 * send-file.js
 * File sending functionality
 */
(function () {
  'use strict';

  let selectedFiles = [];

  document.addEventListener('DOMContentLoaded', function () {
    MockData.init();
    App.initLayout();

    // Populate recipients dropdown
    const recipientSelect = document.getElementById('recipient');
    MockData.getUsers().forEach(user => {
      const opt = document.createElement('option');
      opt.value = user.user_id;
      opt.textContent = `${user.firstName} ${user.lastName} (${user.role})`;
      recipientSelect.appendChild(opt);
    });

    // File input handler
    document.getElementById('fileInput').addEventListener('change', function (e) {
      selectedFiles = Array.from(e.target.files);
      renderFileList();
    });

    // Form submission
    document.getElementById('sendFileForm').addEventListener('submit', function (e) {
      e.preventDefault();

      if (selectedFiles.length === 0) {
        App.showToast('Please select at least one file to send', 'error');
        return;
      }

      const recipient = document.getElementById('recipient').value;
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value;

      // Simulate file send
      App.showToast(`Files sent successfully to recipient!`, 'success');
      
      selectedFiles = [];
      e.target.reset();
      renderFileList();
    });
  });

  function renderFileList() {
    const container = document.getElementById('fileList');
    if (selectedFiles.length === 0) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML = selectedFiles.map((file, idx) => `
      <div class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
        <div class="flex items-center gap-3">
          <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
          </svg>
          <div>
            <p class="text-sm font-medium text-gray-900 dark:text-white">${file.name}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400">${(file.size / 1024).toFixed(1)} KB</p>
          </div>
        </div>
        <button type="button" onclick="removeFile(${idx})" class="text-red-600 hover:text-red-800 dark:hover:text-red-400">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
    `).join('');
  }

  window.removeFile = function (idx) {
    selectedFiles.splice(idx, 1);
    renderFileList();
  };
})();
