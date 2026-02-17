/**
 * Add Job — Member Portal
 * Form to create a new job request
 */
(() => {
  const user = App.getUser();
  if (!user) return;

  // Populate dropdowns
  const processingSelect = document.getElementById("processing_name");
  const departmentSelect = document.getElementById("department");
  const citySelect = document.getElementById("city");
  const agencySelect = document.getElementById("agency");

  processingSelect.innerHTML = `<option value="">Select Processing</option>` +
    MockData.PROCESSING_NAMES.map(p => `<option value="${p.id}">${p.name}</option>`).join("");

  departmentSelect.innerHTML = `<option value="">Select Department</option>` +
    MockData.DEPARTMENTS.map(d => `<option value="${d}">${d}</option>`).join("");

  citySelect.innerHTML = `<option value="">Select City</option>` +
    MockData.CITIES.map(c => `<option value="${c}">${c}</option>`).join("");

  agencySelect.innerHTML = `<option value="">Select Agency</option>` +
    MockData.AGENCIES.map(a => `<option value="${a}">${a}</option>`).join("");

  // Show next ID
  const jobs = MockData.getJobs();
  const nextId = jobs.reduce((max, j) => Math.max(max, j.id), 0) + 1;
  document.getElementById("nextJobId").textContent = `#${nextId}`;

  // Set minimum due date to today
  const dueDateInput = document.getElementById("due_date");
  dueDateInput.min = new Date().toISOString().split("T")[0];

  // Handle form submit
  document.getElementById("addJobForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const jobTitle = document.getElementById("job_title").value.trim();
    const clientName = document.getElementById("client_name").value.trim();
    const dueDate = dueDateInput.value;

    if (!jobTitle || !clientName || !dueDate) {
      App.showToast("Please fill in all required fields", "warning");
      return;
    }

    const processing = MockData.PROCESSING_NAMES.find(p => p.id === parseInt(processingSelect.value));

    const newJob = MockData.addJob({
      job_title: jobTitle,
      client_name: clientName,
      department: departmentSelect.value || "Operations",
      agency: agencySelect.value || "",
      city: citySelect.value || "",
      processing_id: processing ? processing.id : null,
      status: "Pending",
      request: "Pending",
      prof_fee: parseInt(document.getElementById("prof_fee").value) || 0,
      due_date: dueDate,
      assigned_members: [user.userId],
      notes: document.getElementById("notes").value.trim()
    });

    App.showToast(`Job #${newJob.id} "${newJob.job_title}" submitted successfully!`, "success");
    e.target.reset();

    // Update next ID
    document.getElementById("nextJobId").textContent = `#${newJob.id + 1}`;
  });
})();
