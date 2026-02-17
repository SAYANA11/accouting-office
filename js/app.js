/**
 * =============================================================================
 * APP.JS — Core Application Logic
 * =============================================================================
 * Handles sidebar rendering, navbar, dark mode toggle, notification panel,
 * profile dropdown, and shared UI utilities used across all pages.
 * =============================================================================
 */

const App = (() => {
  // ─── Current page detection ─────────────────────────────────────────────────
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  // ─── Auth Check ─────────────────────────────────────────────────────────────
  function checkAuth() {
    const user = sessionStorage.getItem('demo_user');
    if (!user && currentPage !== 'login.html') {
      window.location.href = 'login.html';
      return false;
    }
    return true;
  }

  function logout() {
    sessionStorage.removeItem('demo_user');
    window.location.href = 'login.html';
  }

  // ─── Sidebar HTML Component ─────────────────────────────────────────────────
  function getSidebarHTML() {
    const pendingCount = MockData.getPendingRequests().length;
    const pendingBadge = pendingCount > 0
      ? `<span class="ml-auto bg-yellow-500 text-white text-xs font-bold rounded-full px-2 py-0.5 min-w-[1.5rem] text-center">${pendingCount}</span>`
      : "";

    const menuItems = `
      <!-- Dashboard -->
      <li>
        <a href="index.html" class="group flex items-center gap-3 rounded-md p-2 text-sm text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:shadow-sm hover:text-[#2d5a2d] dark:hover:text-[#63A45E]">
          <svg class="h-6 w-6 shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:rotate-3" viewBox="0 0 24 24" fill="none">
            <path d="M3 13h8V3H3v10zM13 21h8V11h-8v10zM13 3v6h8V3h-8zM3 21h8v-6H3v6z" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg><span>Dashboard</span>
        </a>
      </li>
      <!-- Monthly Summary -->
      <li>
        <a href="monthly-summary.html" class="group flex items-center gap-3 rounded-md p-2 text-sm text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:shadow-sm hover:text-[#6A3B1F] dark:hover:text-[#E2A63A]">
          <svg class="h-6 w-6 shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:rotate-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
          </svg><span>Monthly Summary</span>
        </a>
      </li>
      <!-- Pending Requests -->
      <li>
        <a href="pending-requests.html" class="group flex items-center gap-3 rounded-md p-2 text-sm text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:shadow-sm hover:text-yellow-600 dark:hover:text-yellow-400">
          <svg class="h-6 w-6 shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:rotate-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg><span>Pending Requests</span>${pendingBadge}
        </a>
      </li>
      <!-- Announcements -->
      <li>
        <a href="announcements.html" class="group flex items-center gap-3 rounded-md p-2 text-sm text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:shadow-sm hover:text-[#63A45E] dark:hover:text-emerald-400">
          <svg class="h-6 w-6 shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:rotate-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/>
          </svg><span>Announcements</span>
        </a>
      </li>
      <!-- Users (Dropdown) -->
      <li>
        <div class="relative">
          <button id="users-btn" class="group flex items-center justify-between w-full rounded-md p-2 text-sm text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:shadow-sm hover:text-[#2d5a2d] dark:hover:text-[#63A45E]">
            <div class="flex items-center gap-3">
              <svg class="h-6 w-6 shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:rotate-3" viewBox="0 0 24 24" fill="none">
                <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="1.2"/>
              </svg><span>Users</span>
            </div>
            <svg id="users-caret" class="h-5 w-5 transition-transform duration-200" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <ul id="users-submenu" class="mt-1 ml-8 max-h-0 overflow-hidden transition-[max-height] duration-300 ease-in-out">
            <li><a href="account.html" class="flex items-center gap-3 p-2 text-sm rounded-md text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:text-[#2d5a2d] dark:hover:text-[#63A45E]">
              <svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none"><path d="M12 12v9M5 4v3h14V4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Create Account</span>
            </a></li>
            <li><a href="members.html" class="flex items-center gap-3 p-2 text-sm rounded-md text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:text-[#2d5a2d] dark:hover:text-[#63A45E]">
              <svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h8M4 17h16" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>List of Users</span>
            </a></li>
          </ul>
        </div>
      </li>
      <!-- Add Job -->
      <li>
        <a href="add-job.html" class="flex items-center gap-3 p-2 text-sm rounded-md text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:shadow-sm hover:text-[#2d5a2d] dark:hover:text-[#63A45E]">
          <svg class="h-6 w-6 shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:rotate-3" viewBox="0 0 24 24" fill="none">
            <path d="M3 7h18M3 12h18M3 17h12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          </svg><span>Add Job</span>
        </a>
      </li>
      <!-- List of Projects -->
      <li>
        <a href="list-folder.html" class="flex items-center gap-3 p-2 text-sm rounded-md text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:shadow-sm hover:text-[#2d5a2d] dark:hover:text-[#63A45E]">
          <svg class="h-6 w-6 shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:rotate-3" viewBox="0 0 24 24" fill="none">
            <path d="M3 5h6l2 3h10v11H3V5z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg><span>List of Projects</span>
        </a>
      </li>
      <!-- List of Jobs -->
      <li>
        <a href="jobs.html" class="flex items-center gap-3 p-2 text-sm rounded-md text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:shadow-sm hover:text-[#2d5a2d] dark:hover:text-[#63A45E]">
          <svg class="h-6 w-6 shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:rotate-3" viewBox="0 0 24 24" fill="none">
            <path d="M3 13h8V3H3v10zM13 21h8V11h-8v10z" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg><span>List of Jobs</span>
        </a>
      </li>
      <!-- Recurring Jobs -->
      <li>
        <a href="recurring-jobs.html" class="flex items-center gap-3 p-2 text-sm rounded-md text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:shadow-sm hover:text-[#6A3B1F] dark:hover:text-[#E2A63A]">
          <svg class="h-6 w-6 shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:rotate-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="3"/>
          </svg><span>Recurring Jobs</span>
        </a>
      </li>
      <!-- Secure File Transfer (Dropdown) -->
      <li>
        <div class="relative">
          <button id="file-transfer-btn" class="group flex items-center justify-between w-full rounded-md p-2 text-sm text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:shadow-sm hover:text-[#2d5a2d] dark:hover:text-[#63A45E]">
            <div class="flex items-center gap-3">
              <svg class="h-6 w-6 shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:rotate-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" stroke-linecap="round" stroke-linejoin="round"/>
              </svg><span>Secure File Transfer</span>
            </div>
            <svg id="file-transfer-caret" class="h-5 w-5 transition-transform duration-200" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <ul id="file-transfer-submenu" class="mt-1 ml-8 max-h-0 overflow-hidden transition-[max-height] duration-300 ease-in-out">
            <li><a href="send-file.html" class="flex items-center gap-2 p-2 text-xs rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg><span>Send Files</span>
            </a></li>
            <li><a href="inbox.html" class="flex items-center gap-2 p-2 text-xs rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg><span>Inbox</span>
            </a></li>
            <li><a href="files-received.html" class="flex items-center gap-2 p-2 text-xs rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg><span>Files Received</span>
            </a></li>
            <li><a href="sent-files.html" class="flex items-center gap-2 p-2 text-xs rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg><span>Sent Files (History)</span>
            </a></li>
          </ul>
        </div>
      </li>
      <!-- Archive -->
      <li>
        <a href="archive.html" class="flex items-center gap-3 p-2 text-sm rounded-md text-gray-700 dark:text-gray-300 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-[1.02] hover:shadow-sm hover:text-red-600 dark:hover:text-red-400">
          <svg class="h-6 w-6 shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:rotate-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 6h18"/><path d="M8 6v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V6"/><path d="M10 11v6M14 11v6"/><path d="M5 6l1-2h12l1 2"/>
          </svg><span>Archive</span>
        </a>
      </li>
    `;

    return `
    <aside id="sidebar" class="fixed top-0 left-0 z-50 h-full w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700
      transform transition-transform duration-300 ease-in-out
      -translate-x-full opacity-0 lg:translate-x-0 lg:opacity-100">
      <div class="flex flex-col h-full">
        <!-- Header -->
        <div class="flex items-center justify-between h-16 px-3 border-b border-gray-100 dark:border-gray-700">
          <a href="index.html" class="flex items-center gap-3">
            <div class="h-12 w-12 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">D</div>
            <span class="font-semibold text-lg text-gray-900 dark:text-white">DREAM ALL</span>
          </a>
          <button id="sidebar-close-btn" class="lg:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700" aria-label="Close sidebar">
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M6 18L18 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>

        <!-- Nav Menu -->
        <nav class="flex-1 overflow-y-auto py-4 px-2">
          <ul class="space-y-1">${menuItems}</ul>
        </nav>

        <!-- Footer — Dark Mode -->
        <div class="px-3 py-3 border-t border-gray-100 dark:border-gray-700">
          <button id="dark-toggle" class="flex items-center gap-2 p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 w-full justify-center">
            <svg id="dark-icon" class="h-5 w-5" viewBox="0 0 24 24" fill="none">
              <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span id="dark-label">Dark Mode</span>
          </button>
        </div>
      </div>
    </aside>`;
  }

  // ─── Navbar HTML Component ──────────────────────────────────────────────────
  function getNavbarHTML() {
    const unreadCount = MockData.getNotifications().filter(n => !n.read).length;
    const dotClass = unreadCount > 0 ? "" : "hidden";

    return `
    <header class="fixed top-0 left-0 right-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 transition-colors duration-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="h-16 flex items-center justify-between">
          <div class="w-16 lg:w-64 flex items-center">
            <button id="sidebar-collapse-btn" class="lg:hidden p-2 mr-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700" aria-label="Toggle sidebar">
              <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h12M4 18h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
            </button>
          </div>

          <div class="flex-1"></div>

          <div class="w-64 flex justify-end items-center gap-4">
            <!-- Notification Bell -->
            <div class="relative">
              <button id="notif-btn" class="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 bg-white/80 dark:bg-gray-900/60 shadow-md hover:shadow-xl transition-all duration-200 ring-1 ring-black/5 dark:ring-white/10">
                <svg class="h-5 w-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
                </svg>
                <span id="notif-dot" class="absolute top-0 right-0 w-2 h-2 rounded-full bg-red-500 ring-1 ring-white ${dotClass}"></span>
              </button>
              <div id="notif-menu" class="origin-top-right absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl shadow-2xl bg-white dark:bg-gray-900 ring-1 ring-black/10 dark:ring-white/10 hidden translate-y-1 opacity-0 transition-all duration-200 z-50 overflow-hidden">
                <div class="bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-3">
                  <h3 class="text-white font-semibold text-sm">Notifications</h3>
                </div>
                <div id="notif-items" class="py-1 max-h-80 overflow-y-auto"></div>
                <div class="border-t border-gray-200 dark:border-gray-700">
                  <button id="mark-all-read" class="w-full text-sm font-medium text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    🗑️ Clear all
                  </button>
                </div>
              </div>
            </div>

            <!-- Profile -->
            <div class="relative">
              <button id="profile-btn" class="relative flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                <div class="h-9 w-9 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white font-bold text-sm">JD</div>
                <span class="hidden sm:inline text-sm font-medium text-gray-800 dark:text-gray-200">Admin</span>
                <svg class="h-4 w-4 hidden sm:inline text-gray-600 dark:text-gray-400" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
              <div id="profile-menu" class="origin-top-right absolute right-0 mt-3 w-44 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 hidden translate-y-1 opacity-0 transition-all duration-200">
                <div class="py-1">
                  <a href="#" class="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300" onclick="App.showToast('Profile page — demo only','info');return false;">Profile</a>
                  <a href="#" class="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300" onclick="MockData.resetAll();App.showToast('Data reset!','success');setTimeout(()=>location.reload(),800);return false;">Reset Demo Data</a>
                  <a href="#" class="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700" onclick="App.logout();return false;">Sign Out</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>`;
  }

  // ─── Mobile sidebar backdrop ────────────────────────────────────────────────
  function getBackdropHTML() {
    return `<div id="sidebar-backdrop" class="fixed inset-0 z-40 bg-black/35 backdrop-blur-sm hidden lg:hidden"></div>`;
  }

  // ─── Inject layout into page ────────────────────────────────────────────────
  function initLayout() {
    // Check authentication first
    if (!checkAuth()) return;
    
    const layoutContainer = document.getElementById("app-layout");
    if (!layoutContainer) return;

    // Insert sidebar, navbar, backdrop
    layoutContainer.insertAdjacentHTML("afterbegin", getBackdropHTML() + getSidebarHTML() + getNavbarHTML());

    // Init interactions
    initDarkMode();
    initSidebarToggle();
    initSidebarDropdowns();
    initNotifications();
    initProfileMenu();
  }

  // ─── Dark Mode ──────────────────────────────────────────────────────────────
  function initDarkMode() {
    const toggle = document.getElementById("dark-toggle");
    const html = document.documentElement;

    // Persist preference
    if (localStorage.getItem("darkMode") === "true") {
      html.classList.add("dark");
    }
    updateDarkLabel();

    toggle?.addEventListener("click", () => {
      html.classList.toggle("dark");
      localStorage.setItem("darkMode", html.classList.contains("dark"));
      updateDarkLabel();
    });
  }

  function updateDarkLabel() {
    const label = document.getElementById("dark-label");
    const isDark = document.documentElement.classList.contains("dark");
    if (label) label.textContent = isDark ? "Light Mode" : "Dark Mode";
  }

  // ─── Sidebar Toggle (mobile) ───────────────────────────────────────────────
  function initSidebarToggle() {
    const sidebar = document.getElementById("sidebar");
    const openBtn = document.getElementById("sidebar-collapse-btn");
    const closeBtn = document.getElementById("sidebar-close-btn");
    const backdrop = document.getElementById("sidebar-backdrop");

    function openSidebar() {
      sidebar?.classList.remove("-translate-x-full", "opacity-0");
      sidebar?.classList.add("translate-x-0", "opacity-100");
      backdrop?.classList.remove("hidden");
    }
    function closeSidebar() {
      sidebar?.classList.add("-translate-x-full", "opacity-0");
      sidebar?.classList.remove("translate-x-0", "opacity-100");
      backdrop?.classList.add("hidden");
    }

    openBtn?.addEventListener("click", openSidebar);
    closeBtn?.addEventListener("click", closeSidebar);
    backdrop?.addEventListener("click", closeSidebar);
  }

  // ─── Sidebar Dropdowns ──────────────────────────────────────────────────────
  function initSidebarDropdowns() {
    // Users submenu toggle
    const usersBtn = document.getElementById("users-btn");
    const usersSubmenu = document.getElementById("users-submenu");
    const usersCaret = document.getElementById("users-caret");
    
    usersBtn?.addEventListener("click", () => {
      const isOpen = usersSubmenu.style.maxHeight && usersSubmenu.style.maxHeight !== '0px';
      usersSubmenu.style.maxHeight = isOpen ? '0px' : '200px';
      usersCaret?.classList.toggle('rotate-180');
    });

    // File Transfer submenu toggle
    const fileBtn = document.getElementById("file-transfer-btn");
    const fileSubmenu = document.getElementById("file-transfer-submenu");
    const fileCaret = document.getElementById("file-transfer-caret");
    
    fileBtn?.addEventListener("click", () => {
      const isOpen = fileSubmenu.style.maxHeight && fileSubmenu.style.maxHeight !== '0px';
      fileSubmenu.style.maxHeight = isOpen ? '0px' : '300px';
      fileCaret?.classList.toggle('rotate-180');
    });
  }

  // ─── Notifications Panel ────────────────────────────────────────────────────
  function initNotifications() {
    const btn = document.getElementById("notif-btn");
    const menu = document.getElementById("notif-menu");
    const clearBtn = document.getElementById("mark-all-read");

    btn?.addEventListener("click", (e) => {
      e.stopPropagation();
      menu?.classList.toggle("hidden");
      if (!menu?.classList.contains("hidden")) {
        menu.classList.remove("opacity-0", "translate-y-1");
        menu.classList.add("opacity-100", "translate-y-0");
        renderNotifications();
      }
    });

    clearBtn?.addEventListener("click", () => {
      const notifs = MockData.getNotifications();
      notifs.forEach(n => n.read = true);
      MockData.saveNotifications(notifs);
      renderNotifications();
      document.getElementById("notif-dot")?.classList.add("hidden");
      showToast("All notifications cleared", "success");
    });

    document.addEventListener("click", () => {
      menu?.classList.add("hidden", "opacity-0", "translate-y-1");
    });
    menu?.addEventListener("click", e => e.stopPropagation());
  }

  function renderNotifications() {
    const container = document.getElementById("notif-items");
    if (!container) return;
    const notifs = MockData.getNotifications();

    if (notifs.length === 0) {
      container.innerHTML = `<p class="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">No notifications</p>`;
      return;
    }

    container.innerHTML = notifs.map(n => {
      const typeIcons = {
        job: "💼", completion: "✅", warning: "⚠️", request: "📋",
        announcement: "📢", info: "ℹ️"
      };
      const bgClass = n.read ? "" : "bg-[#e8f5e8] dark:bg-[#2d5a2d]/20";
      const time = formatTimeAgo(n.created_at);

      return `
        <div class="px-4 py-3 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 ${bgClass} cursor-pointer transition-colors">
          <div class="flex items-start gap-3">
            <span class="text-lg">${typeIcons[n.type] || "📌"}</span>
            <div class="flex-1 min-w-0">
              <p class="text-sm text-gray-800 dark:text-gray-200 ${n.read ? '' : 'font-semibold'}">${n.message}</p>
              <p class="text-xs text-gray-400 dark:text-gray-500 mt-0.5">${time}</p>
            </div>
            ${n.read ? '' : '<span class="w-2 h-2 rounded-full bg-[#2d5a2d] mt-1.5 shrink-0"></span>'}
          </div>
        </div>`;
    }).join("");
  }

  // ─── Profile Menu ──────────────────────────────────────────────────────────
  function initProfileMenu() {
    const btn = document.getElementById("profile-btn");
    const menu = document.getElementById("profile-menu");

    btn?.addEventListener("click", (e) => {
      e.stopPropagation();
      menu?.classList.toggle("hidden");
      if (!menu?.classList.contains("hidden")) {
        menu.classList.remove("opacity-0", "translate-y-1");
        menu.classList.add("opacity-100", "translate-y-0");
      }
    });

    document.addEventListener("click", () => {
      menu?.classList.add("hidden", "opacity-0", "translate-y-1");
    });
    menu?.addEventListener("click", e => e.stopPropagation());
  }

  // ─── Toast Notification ─────────────────────────────────────────────────────
  function showToast(message, type = "info", duration = 3000) {
    const colors = {
      success: "bg-green-500",
      error: "bg-red-500",
      warning: "bg-yellow-500 text-gray-900",
      info: "bg-[#2d5a2d]"
    };
    const icons = {
      success: "✓",
      error: "✕",
      warning: "⚠",
      info: "ℹ"
    };

    const toast = document.createElement("div");
    toast.className = `fixed top-20 right-4 z-[9999] flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl text-white text-sm font-medium ${colors[type] || colors.info} transform translate-x-full transition-transform duration-300`;
    toast.innerHTML = `<span class="text-lg">${icons[type] || icons.info}</span><span>${message}</span>`;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove("translate-x-full");
      toast.classList.add("translate-x-0");
    });

    setTimeout(() => {
      toast.classList.add("translate-x-full");
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  // ─── Confirm Dialog (SweetAlert-style) ──────────────────────────────────────
  function confirm(title, text, confirmText = "Confirm") {
    return new Promise((resolve) => {
      const overlay = document.createElement("div");
      overlay.className = "fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4";
      overlay.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6 transform scale-95 transition-transform duration-200">
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
              <svg class="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">${title}</h3>
            <p class="text-gray-600 dark:text-gray-400 text-sm mb-6">${text}</p>
            <div class="flex gap-3 justify-center">
              <button id="confirm-cancel" class="px-5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 font-medium transition-colors">Cancel</button>
              <button id="confirm-ok" class="px-5 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium transition-colors">${confirmText}</button>
            </div>
          </div>
        </div>`;
      document.body.appendChild(overlay);

      requestAnimationFrame(() => {
        overlay.querySelector(".bg-white, .dark\\:bg-gray-800")?.classList.remove("scale-95");
      });

      overlay.querySelector("#confirm-cancel").addEventListener("click", () => { overlay.remove(); resolve(false); });
      overlay.querySelector("#confirm-ok").addEventListener("click", () => { overlay.remove(); resolve(true); });
      overlay.addEventListener("click", (e) => { if (e.target === overlay) { overlay.remove(); resolve(false); } });
    });
  }

  // ─── Utility Functions ──────────────────────────────────────────────────────

  function formatTimeAgo(dateStr) {
    const now = new Date();
    const date = new Date(dateStr);
    const diff = Math.floor((now - date) / 1000);
    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  function formatDate(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  }

  function formatCurrency(amount) {
    return "₱" + Number(amount || 0).toLocaleString();
  }

  function getStatusBadge(status) {
    const map = {
      "Completed": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      "In Progress": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      "Pending": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
      "Delayed": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
    };
    return `<span class="px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${map[status] || ''}">${status}</span>`;
  }

  function getRequestBadge(request) {
    const map = {
      "Approved": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      "Pending": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
      "Rejected": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
    };
    return `<span class="px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${map[request] || ''}">${request}</span>`;
  }

  /**
   * Generate avatar placeholder initials
   */
  function getAvatarInitials(firstName, lastName) {
    return ((firstName?.[0] || "") + (lastName?.[0] || "")).toUpperCase();
  }

  const avatarColors = [
    "from-[#2d5a2d] to-[#63A45E]",
    "from-[#63A45E] to-emerald-600",
    "from-[#6A3B1F] to-[#8B5A2B]",
    "from-[#E2A63A] to-amber-600",
    "from-[#2d5a2d] to-emerald-600",
    "from-teal-600 to-cyan-600",
    "from-[#6A3B1F] to-[#E2A63A]",
    "from-emerald-500 to-teal-600",
    "from-[#63A45E] to-green-600",
    "from-amber-600 to-[#E2A63A]"
  ];

  function getAvatarColor(userId) {
    return avatarColors[userId % avatarColors.length];
  }

  // ─── Public API ─────────────────────────────────────────────────────────────
  return {
    initLayout,
    logout,
    showToast,
    confirm,
    formatTimeAgo,
    formatDate,
    formatCurrency,
    getStatusBadge,
    getRequestBadge,
    getAvatarInitials,
    getAvatarColor,
    currentPage
  };
})();

// Initialize layout on DOM ready
document.addEventListener("DOMContentLoaded", () => App.initLayout());
