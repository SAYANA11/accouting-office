/**
 * =============================================================================
 * ADD-JOB.JS — Create Job Form Logic
 * =============================================================================
 * Populates form dropdowns from mock data, validates input,
 * and creates new job entries in localStorage.
 * =============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  populateFormDropdowns();
  showNextJobId();
  bindFormEvents();
});

// ─── Populate Dropdowns ───────────────────────────────────────────────────────

function populateFormDropdowns() {
  // Processing Names
  const procEl = document.getElementById("processing_name");
  MockData.PROCESSING_NAMES.forEach(p => {
    procEl?.insertAdjacentHTML("beforeend", `<option value="${p.id}">${p.name}</option>`);
  });

  // Departments
  const deptEl = document.getElementById("department");
  MockData.DEPARTMENTS.forEach(d => {
    deptEl?.insertAdjacentHTML("beforeend", `<option value="${d}">${d}</option>`);
  });

  // Cities
  const cityEl = document.getElementById("city");
  MockData.CITIES.forEach(c => {
    cityEl?.insertAdjacentHTML("beforeend", `<option value="${c}">${c}</option>`);
  });

  // Agencies
  const agencyEl = document.getElementById("agency");
  MockData.AGENCIES.forEach(a => {
    agencyEl?.insertAdjacentHTML("beforeend", `<option value="${a}">${a}</option>`);
  });

  // Member checkboxes
  const membersContainer = document.getElementById("member-checkboxes");
  const members = MockData.getUsers().filter(u => u.role === "Member");
  membersContainer.innerHTML = members.map(m => {
    const initials = App.getAvatarInitials(m.firstName, m.lastName);
    const color = App.getAvatarColor(m.user_id);
    return `
      <label class="flex items-center gap-3 p-2 rounded-lg hover:bg-white dark:hover:bg-gray-700 cursor-pointer transition-colors">
        <input type="checkbox" name="members" value="${m.user_id}" class="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500">
        <div class="h-7 w-7 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white text-[10px] font-bold">${initials}</div>
        <span class="text-sm">${m.firstName} ${m.lastName}</span>
      </label>`;
  }).join("");
}

// ─── Next Job ID ──────────────────────────────────────────────────────────────

function showNextJobId() {
  const jobs = MockData.getJobs();
  const maxId = jobs.reduce((max, j) => Math.max(max, j.id), 0);
  const nextIdEl = document.getElementById("nextJobId");
  if (nextIdEl) nextIdEl.textContent = maxId + 1;
}

// ─── Form Submission ──────────────────────────────────────────────────────────

function bindFormEvents() {
  document.getElementById("addJobForm")?.addEventListener("submit", (e) => {
    e.preventDefault();

    // Gather form data
    const jobTitle = document.getElementById("job_title").value.trim();
    const processingId = parseInt(document.getElementById("processing_name").value);
    const department = document.getElementById("department").value;
    const clientName = document.getElementById("client_name").value.trim();
    const city = document.getElementById("city").value;
    const agency = document.getElementById("agency").value;
    const profFee = parseInt(document.getElementById("prof_fee").value) || 0;
    const dueDate = document.getElementById("due_date").value;
    const status = document.getElementById("status").value;

    // Get selected members
    const memberCheckboxes = document.querySelectorAll('input[name="members"]:checked');
    const assignedMembers = Array.from(memberCheckboxes).map(cb => parseInt(cb.value));

    // Validate
    if (!jobTitle || !department || !clientName || !city || !agency || !dueDate) {
      App.showToast("Please fill in all required fields", "error");
      return;
    }

    // Create job
    const newJob = MockData.addJob({
      job_title: jobTitle,
      processing_id: processingId,
      department,
      client_name: clientName,
      city,
      agency,
      prof_fee: profFee,
      due_date: dueDate,
      status,
      assigned_members: assignedMembers
    });

    App.showToast(`Job "${newJob.job_title}" created successfully!`, "success");

    // Reset form and update next ID
    document.getElementById("addJobForm").reset();
    showNextJobId();

    // Redirect after brief delay
    setTimeout(() => {
      window.location.href = "jobs.html";
    }, 1200);
  });
}
