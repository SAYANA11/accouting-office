/**
 * =============================================================================
 * MEMBERS.JS — Members/Users Page Logic
 * =============================================================================
 * Renders member list with search, detail view modal, and assigned jobs display.
 * =============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  renderMembers();
  bindMemberEvents();
});

// ─── Render Members ───────────────────────────────────────────────────────────

function renderMembers(searchTerm = "") {
  const tbody = document.getElementById("members-tbody");
  const cards = document.getElementById("members-cards");
  const countEl = document.getElementById("memberCount");

  let members = MockData.getUsers().filter(u => u.role === "Member");

  if (searchTerm) {
    const s = searchTerm.toLowerCase();
    members = members.filter(m =>
      m.firstName.toLowerCase().includes(s) ||
      m.lastName.toLowerCase().includes(s) ||
      m.username.toLowerCase().includes(s) ||
      m.idNumber.toLowerCase().includes(s)
    );
  }

  if (countEl) countEl.textContent = `${members.length} Members`;

  // Desktop table
  if (tbody) {
    tbody.innerHTML = members.length === 0
      ? `<tr><td colspan="6" class="text-center py-12 text-gray-500">No members found</td></tr>`
      : members.map(m => {
        const initials = App.getAvatarInitials(m.firstName, m.lastName);
        const color = App.getAvatarColor(m.user_id);
        return `
          <tr class="table-row-hover transition-colors">
            <td class="px-6 py-4 text-sm font-mono text-gray-600 dark:text-gray-400">${m.idNumber}</td>
            <td class="px-6 py-4">
              <div class="flex items-center gap-3">
                <div class="h-9 w-9 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold text-xs">${initials}</div>
                <span class="text-sm font-medium">${m.username}</span>
              </div>
            </td>
            <td class="px-6 py-4 text-sm">${m.firstName} ${m.lastName}</td>
            <td class="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">${m.phone_number}</td>
            <td class="px-6 py-4"><span class="px-2.5 py-1 rounded-full text-xs font-semibold ${m.badge_class}">${m.performance_label}</span></td>
            <td class="px-6 py-4">
              <button onclick="viewUserDetail(${m.user_id})" class="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs px-3 py-1.5 rounded-lg transition-colors font-medium">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                View
              </button>
            </td>
          </tr>`;
      }).join("");
  }

  // Mobile cards
  if (cards) {
    cards.innerHTML = members.length === 0
      ? `<p class="text-center py-8 text-gray-500">No members found</p>`
      : members.map(m => {
        const initials = App.getAvatarInitials(m.firstName, m.lastName);
        const color = App.getAvatarColor(m.user_id);
        return `
          <div class="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
            <div class="flex items-center gap-3 mb-3">
              <div class="h-11 w-11 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold text-sm">${initials}</div>
              <div class="flex-1 min-w-0">
                <p class="font-semibold text-sm truncate">${m.firstName} ${m.lastName}</p>
                <p class="text-xs text-gray-500 dark:text-gray-400">@${m.username} · ${m.idNumber}</p>
              </div>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${m.badge_class}">${m.performance_label}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-xs text-gray-500 dark:text-gray-400">${m.phone_number}</span>
              <button onclick="viewUserDetail(${m.user_id})" class="text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline">View Profile</button>
            </div>
          </div>`;
      }).join("");
  }
}

// ─── View User Detail ─────────────────────────────────────────────────────────

function viewUserDetail(userId) {
  const user = MockData.getUserById(userId);
  if (!user) return;

  // Get jobs assigned to this user
  const assignedJobs = MockData.getJobs().filter(j => 
    j.assigned_members?.includes(userId) && j.request === "Approved" && !j.deleted
  );

  const initials = App.getAvatarInitials(user.firstName, user.lastName);
  const color = App.getAvatarColor(user.user_id);

  const content = document.getElementById("userDetailContent");
  if (!content) return;

  content.innerHTML = `
    <div class="text-center mb-6">
      <div class="h-20 w-20 mx-auto rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold text-2xl mb-3">${initials}</div>
      <h4 class="text-lg font-bold text-gray-900 dark:text-white">${user.firstName} ${user.lastName}</h4>
      <p class="text-sm text-gray-500 dark:text-gray-400">@${user.username}</p>
      <span class="inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${user.badge_class}">${user.performance_label}</span>
    </div>
    <div class="space-y-3 text-sm">
      <div class="flex justify-between"><span class="text-gray-500">ID Number</span><span class="font-medium">${user.idNumber}</span></div>
      <div class="flex justify-between"><span class="text-gray-500">Phone</span><span class="font-medium">${user.phone_number}</span></div>
      <div class="flex justify-between"><span class="text-gray-500">Role</span><span class="font-medium">${user.role}</span></div>
      <div class="flex justify-between"><span class="text-gray-500">Assigned Jobs</span><span class="font-medium">${assignedJobs.length}</span></div>
    </div>
    ${assignedJobs.length > 0 ? `
      <div class="mt-5">
        <h5 class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Current Jobs</h5>
        <div class="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
          ${assignedJobs.slice(0, 8).map(j => `
            <div class="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-900/50">
              <span class="text-xs font-medium truncate max-w-[200px]">${j.job_title}</span>
              ${App.getStatusBadge(j.status)}
            </div>
          `).join("")}
          ${assignedJobs.length > 8 ? `<p class="text-xs text-gray-400 text-center">+${assignedJobs.length - 8} more</p>` : ""}
        </div>
      </div>
    ` : ""}
    <div class="mt-6 flex justify-end">
      <button onclick="document.getElementById('userDetailModal').classList.add('hidden')" class="px-5 py-2.5 bg-gray-200 dark:bg-gray-700 rounded-xl text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">Close</button>
    </div>`;

  document.getElementById("userDetailModal")?.classList.remove("hidden");
}

// ─── Events ───────────────────────────────────────────────────────────────────

function bindMemberEvents() {
  let timeout;
  document.getElementById("member-search")?.addEventListener("input", (e) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => renderMembers(e.target.value), 300);
  });
}
