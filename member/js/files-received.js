/**
 * Files Received — Member Portal
 * Shows files received (read) by the current member
 */
(() => {
  const user = App.getUser();
  if (!user) return;

  const tbody = document.getElementById("received-tbody");
  const empty = document.getElementById("received-empty");

  function render() {
    const items = MockData.getFilesReceived(user.userId);

    if (items.length === 0) {
      tbody.innerHTML = "";
      empty?.classList.remove("hidden");
      return;
    }
    empty?.classList.add("hidden");

    tbody.innerHTML = items.map(t => {
      const sender = MockData.getUserById(t.from_user);
      const senderName = sender ? `${sender.firstName} ${sender.lastName}` : "Unknown";
      const initials = sender ? App.getAvatarInitials(sender.firstName, sender.lastName) : "?";
      const colorClass = sender ? App.getAvatarColor(sender.user_id) : "from-gray-500 to-gray-600";
      const fileSizeKB = (t.file_size / 1024).toFixed(1);

      return `
        <tr class="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <td class="py-3 px-4">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center text-white font-bold text-[10px] shrink-0">${initials}</div>
              <span class="text-sm text-gray-900 dark:text-white">${senderName}</span>
            </div>
          </td>
          <td class="py-3 px-4 font-medium text-gray-900 dark:text-white">${t.subject}</td>
          <td class="py-3 px-4 text-gray-600 dark:text-gray-300">${t.file_name}</td>
          <td class="py-3 px-4 text-gray-500">${fileSizeKB} KB</td>
          <td class="py-3 px-4 text-gray-500">${App.formatDate(t.created_at)}</td>
        </tr>
      `;
    }).join("");
  }

  render();
})();
