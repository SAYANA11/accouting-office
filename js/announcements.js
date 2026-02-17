/**
 * =============================================================================
 * ANNOUNCEMENTS.JS — Announcements Page Logic
 * =============================================================================
 * Full CRUD for announcements: create, edit, delete, pin/unpin.
 * All data persisted in localStorage.
 * =============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  renderAnnouncements();
  bindAnnouncementEvents();
});

// ─── Render Announcements ─────────────────────────────────────────────────────

function renderAnnouncements() {
  const container = document.getElementById("announcementsContainer");
  const emptyState = document.getElementById("emptyState");
  if (!container) return;

  const announcements = MockData.getAnnouncements();

  if (announcements.length === 0) {
    container.innerHTML = "";
    emptyState?.classList.remove("hidden");
    return;
  }

  emptyState?.classList.add("hidden");

  // Sort: pinned first, then by date
  const sorted = [...announcements].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.created_at) - new Date(a.created_at);
  });

  container.innerHTML = sorted.map(a => {
    const priorityClass = a.priority === "high" ? "priority-high" : "priority-normal";
    const priorityBadge = a.priority === "high"
      ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 uppercase">Urgent</span>`
      : "";
    const pinnedBadge = a.pinned
      ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">📌 Pinned</span>`
      : "";
    const timeAgo = App.formatTimeAgo(a.created_at);

    return `
      <div class="card-hover bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden ${priorityClass}">
        <div class="p-6">
          <div class="flex items-start justify-between mb-3">
            <div class="flex-1 min-w-0 pr-4">
              <div class="flex items-center gap-2 mb-1 flex-wrap">
                ${pinnedBadge}
                ${priorityBadge}
              </div>
              <h3 class="text-lg font-bold text-gray-900 dark:text-white truncate">${a.title}</h3>
            </div>
            <!-- Actions dropdown -->
            <div class="relative">
              <button onclick="toggleAnnouncementMenu(${a.id})" class="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01"/></svg>
              </button>
              <div id="ann-menu-${a.id}" class="hidden absolute right-0 mt-1 w-36 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-20 overflow-hidden">
                <button onclick="editAnnouncement(${a.id})" class="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                  <svg class="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                  Edit
                </button>
                <button onclick="togglePin(${a.id})" class="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                  <span class="text-base">${a.pinned ? '📌' : '📍'}</span>
                  ${a.pinned ? 'Unpin' : 'Pin'}
                </button>
                <button onclick="deleteAnnouncementAction(${a.id})" class="w-full px-4 py-2.5 text-left text-sm hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                  Delete
                </button>
              </div>
            </div>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">${a.content}</p>
          <div class="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500">
            <div class="flex items-center gap-2">
              <div class="h-6 w-6 rounded-full bg-gradient-to-br from-[#2d5a2d] to-[#63A45E] flex items-center justify-center text-white text-[10px] font-bold">A</div>
              <span>${a.author}</span>
            </div>
            <span>${timeAgo}</span>
          </div>
        </div>
      </div>`;
  }).join("");
}

// ─── Menu Toggle ──────────────────────────────────────────────────────────────

function toggleAnnouncementMenu(id) {
  // Close all menus first
  document.querySelectorAll('[id^="ann-menu-"]').forEach(el => {
    if (el.id !== `ann-menu-${id}`) el.classList.add("hidden");
  });
  document.getElementById(`ann-menu-${id}`)?.classList.toggle("hidden");
}

// Close menus on outside click
document.addEventListener("click", (e) => {
  if (!e.target.closest('[id^="ann-menu-"]') && !e.target.closest('button')) {
    document.querySelectorAll('[id^="ann-menu-"]').forEach(el => el.classList.add("hidden"));
  }
});

// ─── Create / Edit ────────────────────────────────────────────────────────────

function openAnnouncementModal(editData = null) {
  const modal = document.getElementById("announcementModal");
  const title = document.getElementById("announcementModalTitle");
  const form = document.getElementById("announcementForm");

  if (!modal) return;

  if (editData) {
    title.textContent = "Edit Announcement";
    document.getElementById("announcementId").value = editData.id;
    document.getElementById("announcementTitle").value = editData.title;
    document.getElementById("announcementContent").value = editData.content;
    document.getElementById("announcementPriority").value = editData.priority;
    document.getElementById("announcementPinned").checked = editData.pinned;
  } else {
    title.textContent = "Create Announcement";
    form.reset();
    document.getElementById("announcementId").value = "";
  }

  modal.classList.remove("hidden");
}

function closeAnnouncementModal() {
  document.getElementById("announcementModal")?.classList.add("hidden");
}

function editAnnouncement(id) {
  const announcement = MockData.getAnnouncements().find(a => a.id === id);
  if (!announcement) return;
  openAnnouncementModal(announcement);
}

// ─── Pin/Unpin ────────────────────────────────────────────────────────────────

function togglePin(id) {
  const announcement = MockData.getAnnouncements().find(a => a.id === id);
  if (!announcement) return;
  MockData.updateAnnouncement(id, { pinned: !announcement.pinned });
  renderAnnouncements();
  App.showToast(announcement.pinned ? "Announcement unpinned" : "Announcement pinned", "success");
}

// ─── Delete ───────────────────────────────────────────────────────────────────

async function deleteAnnouncementAction(id) {
  const confirmed = await App.confirm(
    "Delete Announcement?",
    "This action cannot be undone. Are you sure?",
    "Delete"
  );
  if (confirmed) {
    MockData.deleteAnnouncement(id);
    renderAnnouncements();
    App.showToast("Announcement deleted", "success");
  }
}

// ─── Event Bindings ───────────────────────────────────────────────────────────

function bindAnnouncementEvents() {
  document.getElementById("createAnnouncementBtn")?.addEventListener("click", () => {
    openAnnouncementModal();
  });

  document.getElementById("announcementForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("announcementId").value;
    const data = {
      title: document.getElementById("announcementTitle").value,
      content: document.getElementById("announcementContent").value,
      priority: document.getElementById("announcementPriority").value,
      pinned: document.getElementById("announcementPinned").checked
    };

    if (id) {
      // Edit
      MockData.updateAnnouncement(parseInt(id), data);
      App.showToast("Announcement updated!", "success");
    } else {
      // Create
      MockData.addAnnouncement(data);
      App.showToast("Announcement created!", "success");
    }

    closeAnnouncementModal();
    renderAnnouncements();
  });
}
