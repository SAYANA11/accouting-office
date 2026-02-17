/**
 * Inbox — Member Portal
 * Shows files sent to the current member
 */
(() => {
  const user = App.getUser();
  if (!user) return;

  const container = document.getElementById("inbox-list");
  const empty = document.getElementById("inbox-empty");

  function render() {
    const items = MockData.getInbox(user.userId);

    if (items.length === 0) {
      container.innerHTML = "";
      empty?.classList.remove("hidden");
      return;
    }
    empty?.classList.add("hidden");

    container.innerHTML = items.map(t => {
      const sender = MockData.getUserById(t.from_user);
      const senderName = sender ? `${sender.firstName} ${sender.lastName}` : "Unknown";
      const initials = sender ? App.getAvatarInitials(sender.firstName, sender.lastName) : "?";
      const colorClass = sender ? App.getAvatarColor(sender.user_id) : "from-gray-500 to-gray-600";
      const unreadClass = t.read ? "" : "border-l-4 border-l-[#2d5a2d]";
      const fileSizeKB = (t.file_size / 1024).toFixed(1);

      return `
        <div class="bg-white/70 dark:bg-neutral-800/70 backdrop-blur-md rounded-2xl shadow-md p-4 hover:shadow-xl transition-shadow ${unreadClass} cursor-pointer" onclick="markRead(${t.id})">
          <div class="flex items-start gap-4">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center text-white font-bold text-sm shrink-0">${initials}</div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between">
                <h3 class="font-semibold text-sm text-gray-900 dark:text-white ${t.read ? '' : 'font-bold'}">${t.subject}</h3>
                <span class="text-xs text-gray-400 whitespace-nowrap ml-2">${App.formatTimeAgo(t.created_at)}</span>
              </div>
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">From: ${senderName}</p>
              <p class="text-xs text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">${t.message || "No message"}</p>
              <div class="flex items-center gap-2 mt-2">
                <span class="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                  ${t.file_name}
                </span>
                <span class="text-xs text-gray-400">${fileSizeKB} KB</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  window.markRead = function(id) {
    MockData.markTransferRead(id);
    render();
  };

  render();
})();
