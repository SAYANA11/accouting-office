/**
 * View Details — demo/member/js/view-details.js
 * Matches original member/viewDetails.php design with nature-inspired colors
 * and proper job steps rendering in 2-column grid
 */
document.addEventListener('DOMContentLoaded', () => {
  const user = App.getUser();
  if (!user) return;

  const params = new URLSearchParams(window.location.search);
  const jobId = parseInt(params.get("id"));

  if (!jobId) {
    document.getElementById("job-header").innerHTML = `<p class="text-center text-gray-400 py-8">No job ID specified.</p>`;
    return;
  }

  const jobs = MockData.getJobs();
  const job = jobs.find(j => j.id === jobId);

  if (!job) {
    document.getElementById("job-header").innerHTML = `<p class="text-center text-gray-400 py-8">Job not found.</p>`;
    return;
  }

  /* ── Render Functions ────────────────────────────────────── */
  function renderHeader() {
    const statusColors = {
      'Completed': 'bg-[#63A45E] text-white',
      'In Progress': 'bg-[#A8D5BA] text-[#6A3B1F]',
      'Pending': 'bg-[#E2A63A] text-[#6A3B1F]',
      'Delayed': 'bg-[#6A3B1F] text-white'
    };
    const statusIcons = {
      'Completed': `<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>`,
      'In Progress': `<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>`,
      'Pending': `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
      'Delayed': `<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>`
    };

    document.getElementById("job-header").innerHTML = `
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border-2 border-gray-300 dark:border-gray-600 p-6 mb-6">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div class="flex-1">
            <h1 class="text-2xl md:text-3xl font-bold text-[#6A3B1F] dark:text-white mb-2">${job.job_title}</h1>
            <div class="flex items-center gap-3">
              <span class="text-xs font-mono bg-[#63A45E]/10 text-[#2d5a2d] dark:text-emerald-400 px-3 py-1 rounded-lg">ID #${job.id}</span>
              <span class="text-xs text-gray-500 dark:text-gray-400">Created ${App.formatDate(job.created_at)}</span>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-sm font-semibold text-[#6A3B1F] dark:text-white">Status:</span>
            <span class="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm shadow-lg transition-all duration-300 ring-2 ring-white/20 dark:ring-gray-600 ${statusColors[job.status] || 'bg-gray-400 text-white'}">
              ${statusIcons[job.status] || ''}
              ${job.status}
            </span>
          </div>
        </div>
      </div>`;
  }

  function renderDetails() {
    const processing = MockData.PROCESSING_NAMES?.find(p => p.id === job.processing_id);
    const details = [
      {
        label: 'Client Name',
        value: job.client_name || '—',
        icon: `<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`,
        bgColor: 'bg-[#63A45E]',
        ringColor: 'ring-[#63A45E]/20'
      },
      {
        label: 'Due Date',
        value: App.formatDate(job.due_date),
        icon: `<svg class="w-5 h-5 text-[#6A3B1F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
        bgColor: 'bg-[#E2A63A]',
        ringColor: 'ring-[#E2A63A]/20 dark:ring-gray-600'
      },
      {
        label: 'Process Name',
        value: processing?.name || 'N/A',
        icon: `<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`,
        bgColor: 'bg-[#63A45E]',
        ringColor: 'ring-[#63A45E]/20 dark:ring-gray-600'
      },
      {
        label: 'Professional Fee',
        value: App.formatCurrency(job.prof_fee),
        icon: `<svg class="w-5 h-5 text-[#6A3B1F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
        bgColor: 'bg-[#E2A63A]',
        ringColor: 'ring-[#E2A63A]/20 dark:ring-gray-600'
      },
      {
        label: 'Department',
        value: job.department || '—',
        icon: `<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`,
        bgColor: 'bg-[#2d5a2d]',
        ringColor: 'ring-[#2d5a2d]/20'
      },
      {
        label: 'Location',
        value: `${job.city || '—'} · ${job.agency || '—'}`,
        icon: `<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
        bgColor: 'bg-[#63A45E]',
        ringColor: 'ring-[#63A45E]/20'
      }
    ];

    document.getElementById("job-details").innerHTML = details.map(d => `
      <div class="group relative bg-white dark:bg-gray-900 p-5 rounded-2xl border-2 border-gray-300 dark:border-gray-600 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-xl ${d.bgColor} flex items-center justify-center shadow-md flex-shrink-0 ring-2 ${d.ringColor}">
            ${d.icon}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-xs font-semibold text-[#2d5a2d] dark:text-gray-200 uppercase tracking-wide mb-1.5">${d.label}</p>
            <p class="text-base font-semibold text-[#6A3B1F] dark:text-white break-words" title="${d.value}">${d.value}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderMembers() {
    const members = MockData.getJobMembers(jobId);
    document.getElementById("assigned-members").innerHTML = `
      <div class="bg-white dark:bg-gray-800 p-6 rounded-2xl border-2 border-gray-300 dark:border-gray-600 shadow-md">
        <div class="flex items-start gap-3 mb-4">
          <div class="w-10 h-10 rounded-xl bg-[#63A45E] flex items-center justify-center shadow-md flex-shrink-0 ring-2 ring-[#63A45E]/20 dark:ring-gray-600">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
          </div>
          <p class="text-xs font-semibold text-[#63A45E] dark:text-gray-200 uppercase tracking-wide mt-2.5">Assigned Members</p>
        </div>
        ${members.length === 0 ? '<p class="text-[#6A3B1F]/70 dark:text-gray-400 text-sm italic pl-13">No members assigned yet.</p>' :
          `<div class="flex flex-wrap gap-2">
            ${members.map(m => `
              <span class="inline-flex items-center gap-1.5 bg-[#e8f5e8] text-[#2d5a2d] px-3 py-1.5 rounded-xl text-sm font-semibold border border-[#2d5a2d]/30 dark:border-gray-600 shadow-sm">
                <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/></svg>
                ${m.username}
              </span>
            `).join('')}
          </div>`}
      </div>`;
  }

  function renderSteps() {
    const steps = MockData.getStepsByJobId(jobId);
    const container = document.getElementById("job-steps");

    if (steps.length === 0) {
      container.innerHTML = `
        <div class="col-span-full bg-white dark:bg-gray-800 rounded-2xl p-6 border-2 border-gray-300 dark:border-gray-600 text-center">
          <p class="text-sm text-gray-400">No steps defined for this job yet.</p>
        </div>`;
      return;
    }

    container.innerHTML = steps.map((step, idx) => {
      const uploads = MockData.getUploadsByStepId(step.id);
      const isComplete = step.step_status === 'Completed';
      const statusColor = isComplete ? 'bg-[#63A45E] text-white' : 'bg-[#E2A63A] text-[#6A3B1F]';
      const borderColor = isComplete ? 'border-gray-300 dark:border-gray-600' : 'border-gray-300 dark:border-gray-600';

      return `
        <div class="group relative overflow-hidden bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl hover:shadow-2xl border-2 ${borderColor} transition-all duration-300 transform hover:-translate-y-1 backdrop-blur-sm">
          <!-- Decorative corner accent -->
          <div class="absolute top-0 right-0 w-32 h-32 ${isComplete ? 'bg-[#63A45E]/10' : 'bg-[#E2A63A]/10'} rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>

          <!-- Step Header -->
          <div class="relative flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="relative">
                <div class="w-12 h-12 rounded-xl bg-[#2d5a2d] flex items-center justify-center text-white font-black text-lg shadow-lg ring-4 ring-white/50 group-hover:scale-110 transition-transform duration-300">
                  ${step.step_number}
                </div>
                ${isComplete ? `
                  <div class="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center">
                    <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                  </div>` : ''}
              </div>
              <div>
                <h3 class="text-lg font-bold text-[#6A3B1F] dark:text-white">Step ${step.step_number}</h3>
                <span class="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl font-bold ${statusColor} shadow-md mt-1 ring-2 ring-white/20">
                  ${isComplete ? 
                    `<svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>` :
                    `<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`}
                  ${isComplete ? 'Complete' : 'In Progress'}
                </span>
              </div>
            </div>
          </div>

          <!-- Description -->
          ${step.step_description ? `
            <div class="relative mb-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border-2 border-gray-300 dark:border-gray-600">
              <div class="flex items-start gap-2 mb-2">
                <svg class="w-5 h-5 text-[#63A45E] dark:text-gray-200 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                <p class="text-xs font-bold text-[#63A45E] dark:text-gray-200 uppercase tracking-wider">Description</p>
              </div>
              <p class="text-[#6A3B1F] dark:text-gray-200 text-sm leading-relaxed pl-7">${step.step_description}</p>
            </div>` : ''}

          <!-- Uploaded Files -->
          ${uploads.length > 0 ? `
            <div class="mb-4">
              <p class="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">📎 Attached Files (${uploads.length}):</p>
              <div class="space-y-2">
                ${uploads.map(u => {
                  const extMap = { pdf: '📄', docx: '📝', xlsx: '📊', jpg: '🖼️', png: '🖼️' };
                  return `
                    <div class="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-lg p-3 border border-gray-300 dark:border-gray-600">
                      <div class="flex items-center gap-2 flex-1 min-w-0">
                        <span class="text-xl">${extMap[u.file_type] || '📎'}</span>
                        <span class="text-sm font-medium text-[#6A3B1F] dark:text-white truncate">${u.file_name}</span>
                      </div>
                      <span class="text-xs text-gray-400 ml-2">${App.formatDate(u.uploaded_at)}</span>
                    </div>`;
                }).join('')}
              </div>
            </div>` : ''}

          <!-- Action Buttons -->
          <div class="flex gap-2">
            <button onclick="changeStepStatus(${step.id}, '${isComplete ? 'In Progress' : 'Completed'}')"
              class="flex-1 group/btn flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 ring-2 ring-white/20 dark:ring-gray-600 ${isComplete ? 'bg-[#E2A63A] hover:bg-[#c8962a] text-[#6A3B1F]' : 'bg-[#63A45E] hover:bg-[#5a934f] text-white'}">
              ${isComplete ?
                `<svg class="w-4 h-4 group-hover/btn:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"/></svg>Unsubmit` :
                `<svg class="w-4 h-4 group-hover/btn:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>Mark Complete`}
            </button>
            <button onclick="simulateUpload(${step.id})"
              class="group/btn flex items-center justify-center gap-2 px-4 py-3 bg-[#2d5a2d] hover:bg-[#234a23] text-white text-sm font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 ring-2 ring-[#2d5a2d]/20">
              <svg class="w-4 h-4 group-hover/btn:translate-y-[-2px] transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>
              Upload
            </button>
          </div>

          ${isComplete && step.completed_at ? `
            <div class="mt-3 flex items-center gap-3 p-3.5 bg-gray-50 dark:bg-gray-800 rounded-xl border-2 border-gray-300 dark:border-gray-600 shadow-sm">
              <div class="w-9 h-9 rounded-lg bg-[#63A45E] dark:bg-gray-900 flex items-center justify-center flex-shrink-0 shadow-md ring-2 ring-[#63A45E]/20 dark:ring-gray-600">
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-xs font-semibold text-[#63A45E] dark:text-gray-200 uppercase tracking-wide">Completed On</p>
                <p class="text-[#6A3B1F] dark:text-white text-sm font-bold">${new Date(step.completed_at).toLocaleString('en-US', {month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit'})}</p>
              </div>
            </div>` : ''}
        </div>`;
    }).join('');
  }

  /* ── Actions ─────────────────────────────────────────────── */
  window.changeStepStatus = function(stepId, newStatus) {
    MockData.updateStepStatus(stepId, newStatus);
    App.showToast(newStatus === 'Completed' ? 'Step marked as complete!' : 'Step reopened', 'success');
    renderSteps();
  };

  window.simulateUpload = function(stepId) {
    const fileName = prompt('Enter file name (e.g., permit_scan.pdf):');
    if (!fileName) return;
    const fileType = fileName.split('.').pop() || 'pdf';
    const uploaded = { file_name: fileName, file_type: fileType, uploaded_at: new Date().toISOString() };
    MockData.addStepUpload(stepId, uploaded);
    App.showToast('File uploaded successfully!', 'success');
    renderSteps();
  };

  /* ── Initialize ──────────────────────────────────────────── */
  renderHeader();
  renderDetails();
  renderMembers();
  renderSteps();
});
