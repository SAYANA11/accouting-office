/**
 * =============================================================================
 * MOCK DATA MODULE
 * =============================================================================
 * Provides realistic dummy data for all pages. Data is seeded into localStorage
 * on first load and can be modified by user interactions (CRUD operations).
 * =============================================================================
 */

const MockData = (() => {
  // ─── Seed data ──────────────────────────────────────────────────────────────

  const SEED_USERS = [
    { user_id: 1, username: "admin", firstName: "John", lastName: "Doe", role: "Admin", phone_number: "09171234567", idNumber: "ADM-0001", profile_img: null, performance_label: "N/A", badge_class: "bg-gray-200 text-gray-600" },
    { user_id: 2, username: "maria.santos", firstName: "Maria", lastName: "Santos", role: "Member", phone_number: "09281234568", idNumber: "MEM-0002", profile_img: null, performance_label: "Excellent", badge_class: "bg-blue-100 text-blue-800" },
    { user_id: 3, username: "carlos.reyes", firstName: "Carlos", lastName: "Reyes", role: "Member", phone_number: "09351234569", idNumber: "MEM-0003", profile_img: null, performance_label: "Good", badge_class: "bg-green-100 text-green-800" },
    { user_id: 4, username: "anna.cruz", firstName: "Anna", lastName: "Cruz", role: "Member", phone_number: "09451234570", idNumber: "MEM-0004", profile_img: null, performance_label: "Average", badge_class: "bg-yellow-100 text-yellow-800" },
    { user_id: 5, username: "james.garcia", firstName: "James", lastName: "Garcia", role: "Member", phone_number: "09171234571", idNumber: "MEM-0005", profile_img: null, performance_label: "Excellent", badge_class: "bg-blue-100 text-blue-800" },
    { user_id: 6, username: "sofia.lim", firstName: "Sofia", lastName: "Lim", role: "Member", phone_number: "09281234572", idNumber: "MEM-0006", profile_img: null, performance_label: "Good", badge_class: "bg-green-100 text-green-800" },
    { user_id: 7, username: "miguel.tan", firstName: "Miguel", lastName: "Tan", role: "Member", phone_number: "09351234573", idNumber: "MEM-0007", profile_img: null, performance_label: "Poor", badge_class: "bg-red-100 text-red-800" },
    { user_id: 8, username: "elena.ramos", firstName: "Elena", lastName: "Ramos", role: "Member", phone_number: "09451234574", idNumber: "MEM-0008", profile_img: null, performance_label: "Good", badge_class: "bg-green-100 text-green-800" },
    { user_id: 9, username: "paolo.mendoza", firstName: "Paolo", lastName: "Mendoza", role: "Member", phone_number: "09171234575", idNumber: "MEM-0009", profile_img: null, performance_label: "Average", badge_class: "bg-yellow-100 text-yellow-800" },
    { user_id: 10, username: "bianca.rivera", firstName: "Bianca", lastName: "Rivera", role: "Member", phone_number: "09281234576", idNumber: "MEM-0010", profile_img: null, performance_label: "Excellent", badge_class: "bg-blue-100 text-blue-800" }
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
    JOBS: "demo_jobs",
    USERS: "demo_users",
    ANNOUNCEMENTS: "demo_announcements",
    NOTIFICATIONS: "demo_notifications",
    INITIALIZED: "demo_initialized"
  };

  /**
   * Initialize localStorage with seed data if not already done
   */
  function init() {
    if (!localStorage.getItem(STORAGE_KEYS.INITIALIZED)) {
      localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(generateJobs()));
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(SEED_USERS));
      localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(generateAnnouncements()));
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(generateNotifications()));
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, "true");
    }
  }

  function getJobs()           { return JSON.parse(localStorage.getItem(STORAGE_KEYS.JOBS) || "[]"); }
  function getUsers()          { return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]"); }
  function getAnnouncements()  { return JSON.parse(localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS) || "[]"); }
  function getNotifications()  { return JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || "[]"); }

  function saveJobs(jobs)                    { localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(jobs)); }
  function saveUsers(users)                  { localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users)); }
  function saveAnnouncements(announcements)  { localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements)); }
  function saveNotifications(notifications)  { localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications)); }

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

  // ─── Constants for forms ────────────────────────────────────────────────────

  return {
    init,
    resetAll,
    // Getters
    getJobs,
    getUsers,
    getAnnouncements,
    getNotifications,
    // Savers
    saveJobs,
    saveUsers,
    saveAnnouncements,
    saveNotifications,
    // Computed
    getDashboardStats,
    getMonthlyTrend,
    getUpcomingDeadlines,
    getPendingRequests,
    getArchivedJobs,
    getJobMembers,
    getUserById,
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
