/**
 * view-details.js
 * Displays detailed job information
 */
(function () {
  'use strict';

  function getJobIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return parseInt(params.get('id'), 10);
  }

  function getStatusBadgeClass(status) {
    switch (status) {
      case 'completed':
        return 'bg-[#2d5a2d] text-white';
      case 'ongoing':
        return 'bg-[#A8D5BA] text-[#6A3B1F]';
      case 'delayed':
        return 'bg-[#6A3B1F] text-white';
      case 'cancelled':
        return 'bg-gray-500 text-white';
      default:
        return 'bg-[#E2A63A] text-[#6A3B1F]';
    }
  }

  function getStatusIcon(status) {
    switch (status) {
      case 'completed':
        return '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>';
      case 'ongoing':
        return '<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>';
      case 'delayed':
        return '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>';
      default:
        return '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>';
    }
  }

  function renderJobDetails(job) {
    // Title and ID
    document.getElementById('job-title').textContent = job.title;
    document.getElementById('job-id-text').textContent = job.id;

    // Status badge
    const statusBadge = document.getElementById('status-badge');
    statusBadge.className = `inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm shadow-lg ring-2 ring-white/20 ${getStatusBadgeClass(job.status)}`;
    statusBadge.innerHTML = getStatusIcon(job.status) + '<span>' + job.status.charAt(0).toUpperCase() + job.status.slice(1) + '</span>';

    // Description
    document.getElementById('job-description').textContent = job.description || 'No description provided.';

    // Details grid
    const detailsGrid = document.getElementById('details-grid');
    const details = [
      {
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>',
        label: 'Client Name',
        value: job.clientName || 'N/A',
        color: 'nature-green'
      },
      {
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>',
        label: 'Due Date',
        value: job.dueDate ? App.formatDate(job.dueDate) : '—',
        color: 'nature-gold'
      },
      {
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        label: 'Process Name',
        value: job.processingName || 'N/A',
        color: 'nature-green'
      },
      {
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        label: 'Professional Fee',
        value: '₱' + (job.profFee || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        color: 'nature-gold'
      },
      {
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>',
        label: 'Department',
        value: job.department || 'N/A',
        color: 'nature-green'
      },
      {
        icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>',
        label: 'Location',
        value: [job.street, job.barangay, job.city, job.province, job.region].filter(Boolean).join(', ') || 'Not set',
        color: 'nature-med'
      }
    ];

    detailsGrid.innerHTML = details.map(detail => `
      <div class="group relative bg-white dark:bg-gray-900 p-5 rounded-2xl border-2 border-gray-300 dark:border-gray-600 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-xl bg-${detail.color} flex items-center justify-center shadow-md flex-shrink-0 ring-2 ring-${detail.color}/20">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              ${detail.icon}
            </svg>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-xs font-semibold text-nature-green dark:text-gray-200 uppercase tracking-wide mb-1.5">${detail.label}</p>
            <p class="text-base font-semibold text-nature-brown dark:text-white break-words" title="${detail.value}">${detail.value}</p>
          </div>
        </div>
      </div>
    `).join('');

    // Assigned members
    const membersList = document.getElementById('members-list');
    const members = MockData.getJobMembers(job.id);
    if (members.length > 0) {
      membersList.innerHTML = members.map(member => `
        <span class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold bg-[#e8f5e8] text-[#2d5a2d] px-3 py-1.5 rounded-lg border border-[#2d5a2d]/30 shadow-sm">
          ${member.firstName} ${member.lastName}
        </span>
      `).join('');
    } else {
      membersList.innerHTML = '<span class="text-gray-500 dark:text-gray-400">No members assigned yet.</span>';
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    MockData.init();
    App.initLayout();

    const jobId = getJobIdFromUrl();
    if (!jobId) {
      App.showToast('No job ID provided', 'error');
      setTimeout(() => { window.location.href = 'jobs.html'; }, 1500);
      return;
    }

    const job = MockData.getJobs().find(j => j.id === jobId);
    if (!job) {
      App.showToast('Job not found', 'error');
      setTimeout(() => { window.location.href = 'jobs.html'; }, 1500);
      return;
    }

    renderJobDetails(job);
  });
})();
