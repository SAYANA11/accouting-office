/**
 * Sent Files — Member Portal
 * History of files sent by the current member
 */
(() => {
  const user = App.getUser();
  if (!user) return;

  const tbody = document.getElementById("sent-tbody");
  const empty = document.getElementById("sent-empty");

  function render() {
    const items = MockData.getSentFiles(user.userId);

    if (items.length === 0) {
      tbody.innerHTML = "";
      empty?.classList.remove("hidden");
      return;
    }
    empty?.classList.add("hidden");

    tbody.innerHTML = items.map(t => {
      const recipient = MockData.getUserById(t.to_user);
      const recipientName = recipient ? `${recipient.firstName} ${recipient.lastName}` : "Unknown";
      const initials = recipient ? App.getAvatarInitials(recipient.firstName, recipient.lastName) : "?";
      const colorClass = recipient ? App.getAvatarColor(recipient.user_id) : "from-gray-500 to-gray-600";
      const fileSizeKB = (t.file_size / 1024).toFixed(1);

      return `
        <tr class="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <td class="py-3 px-4">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center text-white font-bold text-[10px] shrink-0">${initials}</div>
              <span class="text-sm text-gray-900 dark:text-white">${recipientName}</span>
            </div>
          </td>
          <td class="py-3 px-4 font-medium text-gray-900 dark:text-white">${t.subject}</td>
          <td class="py-3 px-4 text-gray-600 dark:text-gray-300">${t.file_name}</td>
          <td class="py-3 px-4 text-gray-500">${fileSizeKB} KB</td>
          <td class="py-3 px-4 text-gray-500">${App.formatDate(t.created_at)}</td>
          <td class="py-3 px-4">
            ${t.read
              ? '<span class="inline-flex items-center gap-1 text-xs text-green-600 dark:text-green-400"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg> Read</span>'
              : '<span class="text-xs text-gray-400">Unread</span>'
            }
          </td>
        </tr>
      `;
    }).join("");
  }

  render();
})();
