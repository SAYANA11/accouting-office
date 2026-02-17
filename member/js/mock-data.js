/**
 * =============================================================================
 * MEMBER MOCK DATA MODULE
 * =============================================================================
 * Extended version with job steps and uploads for member portal
 * =============================================================================
 */

const MockData = (() => {
  // ─── Seed data ──────────────────────────────────────────────────────────────

  const SEED_USERS = [
    { user_id: 1, username: "admin", firstName: "John", lastName: "Doe", role: "Admin", phone_number: "09171234567", idNumber: "ADM-0001", profile_img: null, performance_label: "N/A", badge_class: "bg-gray-200 text-gray-600" },
    { user_id: 2, username: "member", firstName: "Demo", lastName: "Member", role: "Member", phone_number: "09171234568", idNumber: "MEM-0002", profile_img: null, performance_label: "Good", badge_class: "bg-green-100 text-green-800" },
    { user_id: 3, username: "john_doe", firstName: "John", lastName: "Doe", role: "Member", phone_number: "09281234569", idNumber: "MEM-0003", profile_img: null, performance_label: "Excellent", badge_class: "bg-blue-100 text-blue-800" },
    { user_id: 4, username: "jane_smith", firstName: "Jane", lastName: "Smith", role: "Member", phone_number: "09351234570", idNumber: "MEM-0004", profile_img: null, performance_label: "Excellent", badge_class: "bg-blue-100 text-blue-800" },
    { user_id: 5, username: "maria.santos", firstName: "Maria", lastName: "Santos", role: "Member", phone_number: "09281234571", idNumber: "MEM-0005", profile_img: null, performance_label: "Excellent", badge_class: "bg-blue-100 text-blue-800" },
    { user_id: 6, username: "carlos.reyes", firstName: "Carlos", lastName: "Reyes", role: "Member", phone_number: "09351234572", idNumber: "MEM-0006", profile_img: null, performance_label: "Good", badge_class: "bg-green-100 text-green-800" },
    { user_id: 7, username: "sofia.lim", firstName: "Sofia", lastName: "Lim", role: "Member", phone_number: "09281234573", idNumber: "MEM-0007", profile_img: null, performance_label: "Good", badge_class: "bg-green-100 text-green-800" },
    { user_id: 8, username: "miguel.tan", firstName: "Miguel", lastName: "Tan", role: "Member", phone_number: "09351234574", idNumber: "MEM-0008", profile_img: null, performance_label: "Average", badge_class: "bg-yellow-100 text-yellow-800" },
    { user_id: 9, username: "elena.ramos", firstName: "Elena", lastName: "Ramos", role: "Member", phone_number: "09451234575", idNumber: "MEM-0009", profile_img: null, performance_label: "Good", badge_class: "bg-green-100 text-green-800" },
    { user_id: 10, username: "paolo.mendoza", firstName: "Paolo", lastName: "Mendoza", role: "Member", phone_number: "09171234576", idNumber: "MEM-0010", profile_img: null, performance_label: "Average", badge_class: "bg-yellow-100 text-yellow-800" }
  ];

  const DEPARTMENTS = ["Engineering", "Operations", "Legal", "Finance", "HR", "Marketing"];
  const AGENCIES = ["DENR", "DPWH", "LGU Cebu", "LGU Mandaue", "HLURB", "SEC", "BIR", "DTI"];
  const CITIES = ["Cebu City", "Mandaue City", "Lapu-Lapu City", "Talisay City", "Consolacion", "Liloan"];
  const PROCESSING_NAMES = [
    { id: 1, name: "Building Permit" },
    { id: 2, name: "Business Permit" },
    { id: 3, name: "Environmental Compliance" },
    { id: 4, name: "Electrical Permit" },
    { id: 5, name: "Zoning Clearance" },
    { id: 6, name: "Fire Safety Inspection" },
    { id: 7, name: "Occupancy Permit" },
    { id: 8, name: "Demolition Permit" }
  ];

  const CLIENT_NAMES = [
    "ABC Construction Corp.", "Metro Realty Inc.", "Pinnacle Developers",
    "Golden Gate Properties", "Sunrise Builders Co.", "Highland Estates Ltd.",
    "Pacific Tower Group", "Diamond Land Inc.", "Royal Palm Developers",
    "Vista Verde Realty", "Ocean View Holdings", "Summit Engineering",
    "Emerald Bay Properties", "Blue Ridge Builders", "Grand Alliance Corp."
  ];

  const JOB_TITLES = [
    "Building Permit Application", "Fire Safety Compliance", "Zoning Clearance Request",
    "Environmental Impact Assessment", "Business Permit Renewal", "Electrical Permit Filing",
    "Occupancy Certificate Processing", "Demolition Permit Request", "Land Title Transfer",
    "Tax Declaration Update", "Construction Safety Audit", "Water Permit Application",
    "Structural Assessment Report", "Site Development Permit", "Road Right-of-Way Permit",
    "Sanitary Permit Processing", "Fencing Permit Application", "Renovation Permit Filing",
    "Signage Permit Request", "Excavation Permit Processing"
  ];

  /**
   * Generate a random date string between two dates
   */
  function randomDate(start, end) {
    const d = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return d.toISOString().split('T')[0];
  }

  /**
   * Pick random element from array
   */
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /**
   * Generate seed jobs with realistic distribution
   */
  function generateJobs() {
    const jobs = [];
    const statuses = ["Completed", "In Progress", "Pending", "Delayed"];
    const statusWeights = [0.35, 0.30, 0.20, 0.15]; // realistic distribution

    for (let i = 1; i <= 48; i++) {
      // Weighted random status
      const rand = Math.random();
      let status;
      if (rand < statusWeights[0]) status = "Completed";
      else if (rand < statusWeights[0] + statusWeights[1]) status = "In Progress";
      else if (rand < statusWeights[0] + statusWeights[1] + statusWeights[2]) status = "Pending";
      else status = "Delayed";

      const createdDate = randomDate(new Date("2025-04-01"), new Date("2026-02-17"));
      const dueDate = randomDate(new Date(createdDate), new Date("2026-04-30"));
      const profFee = (Math.floor(Math.random() * 50) + 5) * 1000; // 5,000 – 55,000

      // Assign 1-3 random members to each job
      const memberIds = [];
      const numMembers = Math.floor(Math.random() * 3) + 1;
      const availableMembers = SEED_USERS.filter(u => u.role === "Member");
      const shuffled = [...availableMembers].sort(() => 0.5 - Math.random());
      for (let m = 0; m < numMembers; m++) {
        memberIds.push(shuffled[m].user_id);
      }

      jobs.push({
        id: i,
        job_title: pick(JOB_TITLES) + (i > 20 ? ` #${i}` : ""),
        client_name: pick(CLIENT_NAMES),
        department: pick(DEPARTMENTS),
        agency: pick(AGENCIES),
        city: pick(CITIES),
        processing_id: pick(PROCESSING_NAMES).id,
        status: status,
        request: i <= 40 ? "Approved" : (i <= 45 ? "Pending" : "Rejected"),
        prof_fee: profFee,
        created_at: createdDate,
        due_date: dueDate,
        mark_read: i <= 35 ? 1 : 0,
        assigned_members: memberIds,
        deleted: false,
        notes: ""
      });
    }
    return jobs;
  }

  /**
   * Generate seed announcements
   */
  function generateAnnouncements() {
    return [
      {
        id: 1,
        title: "Office Hours Update",
        content: "Starting next week, office hours will be from 8:00 AM to 5:00 PM. Please plan your schedules accordingly. Late submissions will not be accepted after the new cutoff time.",
        priority: "high",
        created_at: "2026-02-15T09:00:00",
        author: "John Doe",
        pinned: true
      },
      {
        id: 2,
        title: "Monthly Team Building Activity",
        content: "We are organizing a team building activity on February 28, 2026. Please confirm your attendance by February 22. Venue: Mountain View Resort, Busay. Lunch and transportation will be provided.",
        priority: "normal",
        created_at: "2026-02-14T14:30:00",
        author: "John Doe",
        pinned: false
      },
      {
        id: 3,
        title: "System Maintenance Notice",
        content: "The project management system will undergo scheduled maintenance on February 20, 2026 from 10 PM to 2 AM. During this time, the system will be unavailable. Please save your work in advance.",
        priority: "high",
        created_at: "2026-02-13T11:00:00",
        author: "John Doe",
        pinned: false
      },
      {
        id: 4,
        title: "New Document Submission Guidelines",
        content: "Effective immediately, all document submissions must follow the new naming convention: [Department]-[JobID]-[DocumentType]. Please refer to the updated handbook for details.",
        priority: "normal",
        created_at: "2026-02-10T08:15:00",
        author: "John Doe",
        pinned: false
      },
      {
        id: 5,
        title: "Holiday Schedule Reminder",
        content: "Please be reminded that February 25 (EDSA Revolution Anniversary) is a regular holiday. No work on this date. Deadline adjustments have been applied to affected projects.",
        priority: "normal",
        created_at: "2026-02-08T16:00:00",
        author: "John Doe",
        pinned: false
      }
    ];
  }

  /**
   * Generate seed job steps
   */
  function generateJobSteps() {
    const steps = [];
    let stepId = 1;
    const jobs = generateJobs();
    
    jobs.forEach(job => {
      // Give each job 3-6 steps
      const numSteps = Math.floor(Math.random() * 4) + 3;
      
      for (let i = 1; i <= numSteps; i++) {
        const stepStatuses = ['Completed', 'In Progress', 'Pending'];
        let status;
        
        // Earlier steps more likely to be completed
        if (job.status === 'Completed') {
          status = 'Completed';
        } else if (job.status === 'In Progress') {
          if (i <= numSteps * 0.6) status = 'Completed';
          else if (i === Math.ceil(numSteps * 0.6) + 1) status = 'In Progress';
          else status = 'Pending';
        } else {
          status = 'Pending';
        }
        
        const stepDescriptions = [
          'Document collection and verification',
          'Submit application to agency',
          'Wait for initial review',
          'Pay processing fees',
          'Complete site inspection',
          'Receive approval certificate',
          'Final document submission',
          'Quality check and validation'
        ];
        
        steps.push({
          id: stepId++,
          job_id: job.id,
          step_number: i,
          description: stepDescriptions[i - 1] || `Step ${i} - Processing`,
          step_status: status,
          created_at: job.created_at,
          completed_at: status === 'Completed' ? randomDate(new Date(job.created_at), new Date()) : null,
          assigned_member: job.assigned_members[0] || null
        });
      }
    });
    
    return steps;
  }

  /**
   * Generate seed step uploads
   */
  function generateStepUploads() {
    const uploads = [];
    let uploadId = 1;
    const steps = generateJobSteps();
    
    steps.forEach(step => {
      // 60% chance a step has uploads
      if (Math.random() < 0.6 && step.step_status !== 'Pending') {
        const numUploads = Math.floor(Math.random() * 3) + 1;
        const fileTypes = [
          { name: 'application_form.pdf', type: 'application/pdf', size: 245000 },
          { name: 'site_plan.pdf', type: 'application/pdf', size: 1240000 },
          { name: 'photos.zip', type: 'application/zip', size: 3450000 },
          { name: 'requirements.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', size: 125000 },
          { name: 'payment_receipt.jpg', type: 'image/jpeg', size: 890000 },
          { name: 'inspection_report.pdf', type: 'application/pdf', size: 567000 }
        ];
        
        for (let i = 0; i < numUploads; i++) {
          const file = pick(fileTypes);
          uploads.push({
            id: uploadId++,
            step_id: step.id,
            job_id: step.job_id,
            file_name: file.name,
            file_type: file.type,
            file_size: file.size,
            uploaded_by: step.assigned_member,
            uploaded_at: step.completed_at || randomDate(new Date(step.created_at), new Date()),
            note: i === 0 ? 'All required documents attached' : ''
          });
        }
      }
    });
    
    return uploads;
  }

  /**
   * Generate seed notifications
   */
  function generateNotifications() {
    return [
      { id: 1, message: "New job assigned: Building Permit Application", type: "job", read: false, created_at: "2026-02-17T08:30:00" },
      { id: 2, message: "Maria Santos completed Fire Safety Compliance", type: "completion", read: false, created_at: "2026-02-16T15:45:00" },
      { id: 3, message: "Deadline approaching: Zoning Clearance Request (Feb 20)", type: "warning", read: false, created_at: "2026-02-16T09:00:00" },
      { id: 4, message: "Carlos Reyes requested job approval", type: "request", read: true, created_at: "2026-02-15T14:20:00" },
      { id: 5, message: "New announcement posted: Office Hours Update", type: "announcement", read: true, created_at: "2026-02-15T09:05:00" },
      { id: 6, message: "Job #12 status changed to Delayed", type: "warning", read: true, created_at: "2026-02-14T11:30:00" }
    ];
  }

  // ─── Storage helpers ────────────────────────────────────────────────────────

  const STORAGE_KEYS = {
    JOBS: "member_demo_jobs",
    USERS: "member_demo_users",
    ANNOUNCEMENTS: "member_demo_announcements",
    NOTIFICATIONS: "member_demo_notifications",
    JOB_STEPS: "member_demo_job_steps",
    STEP_UPLOADS: "member_demo_step_uploads",
    FILE_TRANSFERS: "member_demo_file_transfers",
    RECURRING_JOBS: "member_demo_recurring_jobs",
    INITIALIZED: "member_demo_initialized"
  };

  /**
   * Generate seed file transfers
   */
  function generateFileTransfers() {
    const subjects = [
      "Updated site plan", "Permit application docs", "Inspection photos",
      "Monthly report", "Client requirements", "Payment receipt scan",
      "Revised blueprints", "Compliance certificate"
    ];
    const transfers = [];
    for (let i = 1; i <= 12; i++) {
      const fromId = pick(SEED_USERS.filter(u => u.role === "Member")).user_id;
      let toId;
      do { toId = pick(SEED_USERS.filter(u => u.role === "Member")).user_id; } while (toId === fromId);
      transfers.push({
        id: i,
        from_user: fromId,
        to_user: toId,
        subject: pick(subjects),
        message: "Please review the attached documents and provide feedback at your earliest convenience.",
        file_name: pick(["document.pdf", "report.docx", "photos.zip", "plan.dwg", "receipt.jpg", "data.xlsx"]),
        file_size: Math.floor(Math.random() * 5000000) + 100000,
        read: i <= 8,
        created_at: randomDate(new Date("2025-12-01"), new Date("2026-02-17"))
      });
    }
    return transfers;
  }

  /**
   * Generate seed recurring jobs
   */
  function generateRecurringJobs() {
    const frequencies = ["Daily", "Weekly", "Bi-weekly", "Monthly", "Quarterly"];
    const recurringTitles = [
      "Weekly Status Report", "Monthly Compliance Check", "Bi-weekly Site Inspection",
      "Daily Log Submission", "Quarterly Audit Review", "Monthly Client Update",
      "Weekly Document Backup", "Monthly Safety Audit"
    ];
    const items = [];
    for (let i = 1; i <= 8; i++) {
      const freq = pick(frequencies);
      const nextDue = new Date();
      nextDue.setDate(nextDue.getDate() + Math.floor(Math.random() * 30) + 1);
      items.push({
        id: i,
        title: recurringTitles[i - 1] || `Recurring Task ${i}`,
        frequency: freq,
        assigned_to: pick(SEED_USERS.filter(u => u.role === "Member")).user_id,
        next_due: nextDue.toISOString().split("T")[0],
        status: i <= 6 ? "Active" : "Paused",
        last_run: randomDate(new Date("2026-01-01"), new Date("2026-02-17")),
        created_at: randomDate(new Date("2025-06-01"), new Date("2025-12-31"))
      });
    }
    return items;
  }

  /**
   * Initialize localStorage with seed data if not already done
   */
  function init() {
    if (!localStorage.getItem(STORAGE_KEYS.INITIALIZED)) {
      localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(generateJobs()));
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(SEED_USERS));
      localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(generateAnnouncements()));
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(generateNotifications()));
      localStorage.setItem(STORAGE_KEYS.JOB_STEPS, JSON.stringify(generateJobSteps()));
      localStorage.setItem(STORAGE_KEYS.STEP_UPLOADS, JSON.stringify(generateStepUploads()));
      localStorage.setItem(STORAGE_KEYS.FILE_TRANSFERS, JSON.stringify(generateFileTransfers()));
      localStorage.setItem(STORAGE_KEYS.RECURRING_JOBS, JSON.stringify(generateRecurringJobs()));
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, "true");
    }
    // Backfill new data stores for existing installs
    if (!localStorage.getItem(STORAGE_KEYS.FILE_TRANSFERS)) {
      localStorage.setItem(STORAGE_KEYS.FILE_TRANSFERS, JSON.stringify(generateFileTransfers()));
    }
    if (!localStorage.getItem(STORAGE_KEYS.RECURRING_JOBS)) {
      localStorage.setItem(STORAGE_KEYS.RECURRING_JOBS, JSON.stringify(generateRecurringJobs()));
    }
  }

  function getJobs()           { return JSON.parse(localStorage.getItem(STORAGE_KEYS.JOBS) || "[]"); }
  function getUsers()          { return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]"); }
  function getAnnouncements()  { return JSON.parse(localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS) || "[]"); }
  function getNotifications()  { return JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || "[]"); }
  function getJobSteps()       { return JSON.parse(localStorage.getItem(STORAGE_KEYS.JOB_STEPS) || "[]"); }
  function getStepUploads()    { return JSON.parse(localStorage.getItem(STORAGE_KEYS.STEP_UPLOADS) || "[]"); }
  function getFileTransfers()  { return JSON.parse(localStorage.getItem(STORAGE_KEYS.FILE_TRANSFERS) || "[]"); }
  function getRecurringJobs()  { return JSON.parse(localStorage.getItem(STORAGE_KEYS.RECURRING_JOBS) || "[]"); }

  function saveJobs(jobs)                    { localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(jobs)); }
  function saveUsers(users)                  { localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users)); }
  function saveAnnouncements(announcements)  { localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements)); }
  function saveNotifications(notifications)  { localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications)); }
  function saveJobSteps(steps)               { localStorage.setItem(STORAGE_KEYS.JOB_STEPS, JSON.stringify(steps)); }
  function saveStepUploads(uploads)          { localStorage.setItem(STORAGE_KEYS.STEP_UPLOADS, JSON.stringify(uploads)); }
  function saveFileTransfers(transfers)      { localStorage.setItem(STORAGE_KEYS.FILE_TRANSFERS, JSON.stringify(transfers)); }
  function saveRecurringJobs(items)          { localStorage.setItem(STORAGE_KEYS.RECURRING_JOBS, JSON.stringify(items)); }

  /**
   * Reset all data back to seed
   */
  function resetAll() {
    localStorage.removeItem(STORAGE_KEYS.INITIALIZED);
    init();
  }

  // ─── Computed data helpers ──────────────────────────────────────────────────

  /**
   * Get dashboard statistics for a given date range (defaults to current month)
   */
  function getDashboardStats(fromDate, toDate) {
    const jobs = getJobs().filter(j => j.request === "Approved" && !j.deleted);

    let filtered = jobs;
    if (fromDate && toDate) {
      filtered = jobs.filter(j => j.created_at >= fromDate && j.created_at <= toDate);
    } else {
      // Current month
      const now = new Date();
      const monthStr = now.toISOString().slice(0, 7); // "2026-02"
      filtered = jobs.filter(j => j.created_at.slice(0, 7) === monthStr);
    }

    return {
      totalProjects: filtered.length,
      completedProjects: filtered.filter(j => j.status === "Completed").length,
      inProgressProjects: filtered.filter(j => j.status === "In Progress").length,
      pendingProjects: filtered.filter(j => j.status === "Pending").length,
      delayedProjects: filtered.filter(j => j.status === "Delayed").length,
      totalClients: new Set(filtered.map(j => j.client_name)).size
    };
  }

  /**
   * Get monthly trend data (past 10 months)
   */
  function getMonthlyTrend() {
    const jobs = getJobs().filter(j => j.request === "Approved" && !j.deleted);
    const labels = [];
    const counts = [];
    const fees = [];
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    for (let i = 9; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const monthKey = d.toISOString().slice(0, 7);
      labels.push(monthNames[d.getMonth()]);

      const monthJobs = jobs.filter(j => j.created_at.slice(0, 7) === monthKey);
      counts.push(monthJobs.length);
      fees.push(monthJobs.reduce((sum, j) => sum + (j.prof_fee || 0), 0));
    }

    return { labels, counts, fees };
  }

  /**
   * Get upcoming deadlines (within 7 days)
   */
  function getUpcomingDeadlines() {
    const today = new Date().toISOString().split('T')[0];
    const sevenDays = new Date();
    sevenDays.setDate(sevenDays.getDate() + 7);
    const sevenDaysStr = sevenDays.toISOString().split('T')[0];

    return getJobs()
      .filter(j => j.request === "Approved" && !j.deleted && j.status !== "Completed"
        && j.due_date >= today && j.due_date <= sevenDaysStr)
      .sort((a, b) => a.due_date.localeCompare(b.due_date));
  }

  /**
   * Get pending job requests
   */
  function getPendingRequests() {
    return getJobs().filter(j => j.request === "Pending" && !j.deleted);
  }

  /**
   * Get archived (deleted) jobs
   */
  function getArchivedJobs() {
    return getJobs().filter(j => j.deleted);
  }

  /**
   * Get members of a specific job
   */
  function getJobMembers(jobId) {
    const job = getJobs().find(j => j.id === jobId);
    if (!job) return [];
    const users = getUsers();
    return job.assigned_members.map(uid => users.find(u => u.user_id === uid)).filter(Boolean);
  }

  /**
   * Get member by user_id
   */
  function getUserById(userId) {
    return getUsers().find(u => u.user_id === userId);
  }

  /**
   * Get steps for a specific job
   */
  function getStepsByJobId(jobId) {
    return getJobSteps().filter(s => s.job_id === jobId).sort((a, b) => a.step_number - b.step_number);
  }

  /**
   * Get uploads for a specific step
   */
  function getUploadsByStepId(stepId) {
    return getStepUploads().filter(u => u.step_id === stepId);
  }

  /**
   * Get all uploads for a job
   */
  function getUploadsByJobId(jobId) {
    return getStepUploads().filter(u => u.job_id === jobId);
  }

  /**
   * Get jobs assigned to a specific member
   */
  function getJobsByMemberId(userId) {
    return getJobs().filter(j => j.assigned_members.includes(userId) && !j.deleted);
  }

  /**
   * Update step status
   */
  function updateStepStatus(stepId, status, note = '') {
    const steps = getJobSteps();
    const idx = steps.findIndex(s => s.id === stepId);
    if (idx === -1) return null;
    
    steps[idx].step_status = status;
    if (status === 'Completed') {
      steps[idx].completed_at = new Date().toISOString();
    }
    
    saveJobSteps(steps);
    return steps[idx];
  }

  /**
   * Add upload to a step
   */
  function addStepUpload(stepId, fileData) {
    const steps = getJobSteps();
    const step = steps.find(s => s.id === stepId);
    if (!step) return null;
    
    const uploads = getStepUploads();
    const maxId = uploads.reduce((max, u) => Math.max(max, u.id), 0);
    
    const newUpload = {
      id: maxId + 1,
      step_id: stepId,
      job_id: step.job_id,
      ...fileData,
      uploaded_at: new Date().toISOString()
    };
    
    uploads.push(newUpload);
    saveStepUploads(uploads);
    return newUpload;
  }

  /**
   * Add a notification
   */
  function addNotification(message, type = "info") {
    const notifs = getNotifications();
    notifs.unshift({
      id: Date.now(),
      message,
      type,
      read: false,
      created_at: new Date().toISOString()
    });
    saveNotifications(notifs);
  }

  // ─── CRUD Operations ───────────────────────────────────────────────────────

  function addJob(jobData) {
    const jobs = getJobs();
    const maxId = jobs.reduce((max, j) => Math.max(max, j.id), 0);
    const newJob = {
      id: maxId + 1,
      ...jobData,
      request: "Approved",
      mark_read: 0,
      deleted: false,
      created_at: new Date().toISOString().split('T')[0]
    };
    jobs.push(newJob);
    saveJobs(jobs);
    addNotification(`New job created: ${newJob.job_title}`, "job");
    return newJob;
  }

  function updateJob(id, updates) {
    const jobs = getJobs();
    const idx = jobs.findIndex(j => j.id === id);
    if (idx === -1) return null;
    jobs[idx] = { ...jobs[idx], ...updates };
    saveJobs(jobs);
    return jobs[idx];
  }

  function deleteJob(id) {
    const jobs = getJobs();
    const idx = jobs.findIndex(j => j.id === id);
    if (idx === -1) return false;
    jobs[idx].deleted = true;
    saveJobs(jobs);
    addNotification(`Job "${jobs[idx].job_title}" moved to archive`, "warning");
    return true;
  }

  function restoreJob(id) {
    const jobs = getJobs();
    const idx = jobs.findIndex(j => j.id === id);
    if (idx === -1) return false;
    jobs[idx].deleted = false;
    saveJobs(jobs);
    return true;
  }

  function approveRequest(id) {
    return updateJob(id, { request: "Approved" });
  }

  function rejectRequest(id) {
    return updateJob(id, { request: "Rejected" });
  }

  function addAnnouncement(data) {
    const items = getAnnouncements();
    const maxId = items.reduce((max, a) => Math.max(max, a.id), 0);
    const newItem = {
      id: maxId + 1,
      ...data,
      created_at: new Date().toISOString(),
      author: "John Doe"
    };
    items.unshift(newItem);
    saveAnnouncements(items);
    addNotification(`New announcement: ${newItem.title}`, "announcement");
    return newItem;
  }

  function updateAnnouncement(id, updates) {
    const items = getAnnouncements();
    const idx = items.findIndex(a => a.id === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...updates };
    saveAnnouncements(items);
    return items[idx];
  }

  function deleteAnnouncement(id) {
    let items = getAnnouncements();
    items = items.filter(a => a.id !== id);
    saveAnnouncements(items);
    return true;
  }

  /**
   * Send a file transfer
   */
  function sendFileTransfer(data) {
    const transfers = getFileTransfers();
    const maxId = transfers.reduce((max, t) => Math.max(max, t.id), 0);
    const newTransfer = {
      id: maxId + 1,
      ...data,
      read: false,
      created_at: new Date().toISOString()
    };
    transfers.push(newTransfer);
    saveFileTransfers(transfers);
    addNotification(`File sent: ${data.subject}`, "job");
    return newTransfer;
  }

  /**
   * Get inbox for a user (files sent TO them)
   */
  function getInbox(userId) {
    return getFileTransfers().filter(t => t.to_user === userId).sort((a, b) => b.created_at.localeCompare(a.created_at));
  }

  /**
   * Get sent files by a user
   */
  function getSentFiles(userId) {
    return getFileTransfers().filter(t => t.from_user === userId).sort((a, b) => b.created_at.localeCompare(a.created_at));
  }

  /**
   * Get files received (read) by a user
   */
  function getFilesReceived(userId) {
    return getFileTransfers().filter(t => t.to_user === userId && t.read).sort((a, b) => b.created_at.localeCompare(a.created_at));
  }

  /**
   * Mark transfer as read
   */
  function markTransferRead(transferId) {
    const transfers = getFileTransfers();
    const idx = transfers.findIndex(t => t.id === transferId);
    if (idx !== -1) { transfers[idx].read = true; saveFileTransfers(transfers); }
  }

  /**
   * Get recurring jobs for a user
   */
  function getRecurringJobsByUser(userId) {
    return getRecurringJobs().filter(r => r.assigned_to === userId);
  }

  // ─── Constants for forms ────────────────────────────────────────────────────

  return {
    init,
    resetAll,
    // Getters
    getJobs,
    getUsers,
    getAnnouncements,
    getNotifications,
    getJobSteps,
    getStepUploads,
    // Savers
    saveJobs,
    saveUsers,
    saveAnnouncements,
    saveNotifications,
    saveJobSteps,
    saveStepUploads,
    saveFileTransfers,
    saveRecurringJobs,
    // Computed
    getDashboardStats,
    getMonthlyTrend,
    getUpcomingDeadlines,
    getPendingRequests,
    getArchivedJobs,
    getJobMembers,
    getUserById,
    getStepsByJobId,
    getUploadsByStepId,
    getUploadsByJobId,
    getJobsByMemberId,
    getFileTransfers,
    getRecurringJobs,
    getInbox,
    getSentFiles,
    getFilesReceived,
    markTransferRead,
    getRecurringJobsByUser,
    sendFileTransfer,
    addNotification,
    // CRUD
    addJob,
    updateJob,
    deleteJob,
    restoreJob,
    approveRequest,
    rejectRequest,
    addAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    updateStepStatus,
    addStepUpload,
    // Constants
    DEPARTMENTS,
    AGENCIES,
    CITIES,
    PROCESSING_NAMES,
    CLIENT_NAMES
  };
})();

// Auto-initialize on load
MockData.init();
