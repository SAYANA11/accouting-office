/**
 * Recurring Jobs — Member Portal
 * Shows recurring tasks assigned to the current member
 */
(() => {
  const user = App.getUser();
  if (!user) return;

  const tbody = document.getElementById("recurring-tbody");
  const empty = document.getElementById("recurring-empty");

  function render() {
    const items = MockData.getRecurringJobsByUser(user.userId);

    if (items.length === 0) {
      tbody.innerHTML = "";
      empty?.classList.remove("hidden");
      return;
    }
    empty?.classList.add("hidden");

    tbody.innerHTML = items.map(r => {
      const statusClass = r.status === "Active"
        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
        : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400";

      const freqColors = {
        Daily: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
        Weekly: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
        "Bi-weekly": "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
        Monthly: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
        Quarterly: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400"
      };

      return `
        <tr class="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
          <td class="py-3 px-4 font-mono text-xs text-gray-500">#${r.id}</td>
          <td class="py-3 px-4 font-medium text-gray-900 dark:text-white">${r.title}</td>
          <td class="py-3 px-4"><span class="px-2.5 py-1 rounded-full text-xs font-semibold ${freqColors[r.frequency] || ''}">${r.frequency}</span></td>
          <td class="py-3 px-4 text-gray-600 dark:text-gray-300">${App.formatDate(r.next_due)}</td>
          <td class="py-3 px-4 text-gray-600 dark:text-gray-300">${App.formatDate(r.last_run)}</td>
          <td class="py-3 px-4"><span class="px-2.5 py-1 rounded-full text-xs font-semibold ${statusClass}">${r.status}</span></td>
        </tr>
      `;
    }).join("");
  }

  render();
})();
