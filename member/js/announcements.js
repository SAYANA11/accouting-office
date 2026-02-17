/**
 * Announcements — demo/member/js/announcements.js
 * Matches original member/announcements.php design with gradient cards,
 * announcement types, mark as read functionality, and comment system
 */
document.addEventListener('DOMContentLoaded', () => {
  const user = App.getUser();
  if (!user) return;

  const markAllReadBtn = document.getElementById('markAllReadBtn');
  const currentUserId = user.userId;

  // Load announcements
  loadAnnouncements();

  /* ── Mark All Read ────────────────────────────────────────── */
  markAllReadBtn.addEventListener('click', async () => {
    const confirmed = await App.confirm(
      'Mark All as Read?',
      'This will mark all announcements as read'
    );

    if (confirmed) {
      const announcements = MockData.getAnnouncements();
      announcements.forEach(a => {
        if (!a.read_by) a.read_by = [];
        if (!a.read_by.includes(currentUserId)) {
          a.read_by.push(currentUserId);
        }
      });
      MockData.saveAnnouncements(announcements);
      App.showToast('All announcements marked as read', 'success');
      loadAnnouncements();
    }
  });

  /* ── Load Announcements ───────────────────────────────────── */
  function loadAnnouncements() {
    const container = document.getElementById('announcementsContainer');
    const emptyState = document.getElementById('emptyState');
    const announcements = MockData.getAnnouncements();

    if (announcements.length === 0) {
      container.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    container.innerHTML = '';

    // Sort by created_at DESC
    const sorted = [...announcements].sort((a, b) => 
      new Date(b.created_at) - new Date(a.created_at)
    );

    sorted.forEach(announcement => {
      const card = createAnnouncementCard(announcement);
      container.appendChild(card);
    });
  }

  /* ── Create Announcement Card ─────────────────────────────── */
  function createAnnouncementCard(announcement) {
    const card = document.createElement('div');
    const isUnread = !announcement.read_by || !announcement.read_by.includes(currentUserId);
    const borderColor = isUnread ? 'border-l-4 border-red-500' : 'border-l-4 border-gray-300 dark:border-gray-600';
    const bgColor = isUnread ? 'bg-red-50 dark:bg-red-900/20' : 'bg-white dark:bg-gray-800';

    card.className = `${bgColor} rounded-2xl shadow-lg card-hover p-6 border border-gray-200 dark:border-gray-700 ${borderColor}`;
    card.dataset.announcementId = announcement.id;

    const date = new Date(announcement.created_at);
    const formattedDate = date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Announcement Type Badge
    let typeDisplay = '';
    if (announcement.type) {
      const typeMap = {
        'memo': { label: 'Memo', class: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
        'policy': { label: 'Policy', class: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' },
        'reminders': { label: 'Reminders', class: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
        'events&others': { label: 'Events & Others', class: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' }
      };
      const typeInfo = typeMap[announcement.type] || { label: announcement.type, class: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300' };
      typeDisplay = `<span class="px-3 py-1 rounded-full text-xs font-semibold ${typeInfo.class}">${typeInfo.label}</span>`;
    }

    // Creator info
    const creator = MockData.getUserById(announcement.user_id);
    const creatorName = creator ? creator.username : 'Admin';

    card.innerHTML = `
      <div class="flex items-start justify-between mb-4">
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-2 flex-wrap">
            <h3 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">${escapeHtml(announcement.title)}</h3>
            ${typeDisplay}
            ${isUnread ? '<span class="px-2 py-1 text-xs font-bold text-white bg-red-500 rounded-full unread-badge">NEW</span>' : ''}
          </div>
          <p class="text-sm text-gray-500 dark:text-gray-400">By ${escapeHtml(creatorName)}</p>
        </div>
      </div>
      
      <div class="text-base sm:text-lg text-gray-700 dark:text-gray-300 mb-4 whitespace-pre-wrap leading-relaxed">${escapeHtml(announcement.content)}</div>
      
      <div class="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <span class="text-sm text-gray-500 dark:text-gray-400">${formattedDate}</span>
        ${isUnread ? 
          `<button onclick="markAnnouncementAsRead(${announcement.id})" class="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">Mark as Read</button>` : 
          '<span class="text-sm text-green-600 dark:text-green-400">✓ Read</span>'}
      </div>
      
      <!-- Comments Section -->
      <div class="mt-6 pt-6 border-t-2 border-gray-200 dark:border-gray-700">
        <div class="flex items-center justify-between mb-4">
          <h4 class="text-lg font-bold text-gray-900 dark:text-white">Comments</h4>
          <button onclick="toggleComments(${announcement.id})" class="text-sm text-indigo-600 dark:text-indigo-400 hover:underline font-medium">
            <span id="toggleText_${announcement.id}">Show Comments</span>
          </button>
        </div>
        
        <!-- Comments Container -->
        <div id="commentsContainer_${announcement.id}" class="hidden space-y-4 mb-4">
          <!-- Comments will be loaded here -->
        </div>
        
        <!-- Comment Form -->
        <form id="commentForm_${announcement.id}" class="mt-4 p-4 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800/60 dark:to-gray-900/60 rounded-xl border-2 border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200">
          <div class="flex gap-3 items-start">
            <div class="w-11 h-11 rounded-full ring-4 ring-indigo-500/30 dark:ring-indigo-400/50 bg-gradient-to-br ${App.getAvatarColor(currentUserId)} flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-lg">
              ${App.getAvatarInitials(user.name.split(' ')[0] || 'U', user.name.split(' ')[1] || '')}
            </div>
            <div class="flex-1 flex flex-col gap-2">
              <input type="text" name="comment" placeholder="Write a comment..." required
                class="w-full rounded-xl px-4 py-3 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-200 shadow-sm">
            </div>
            <button type="submit" class="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 active:scale-95 self-start">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
              </svg>
              Post
            </button>
          </div>
        </form>
      </div>
    `;

    // Auto-mark as read when card is clicked (if unread)
    if (isUnread) {
      card.addEventListener('click', (e) => {
        if (!e.target.closest('button') && !e.target.closest('form') && !e.target.closest('input')) {
          markAsRead(announcement.id);
        }
      });
    }

    // Setup comment form
    const form = card.querySelector(`#commentForm_${announcement.id}`);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      postComment(announcement.id, form);
    });

    return card;
  }

  /* ── Toggle Comments ──────────────────────────────────────── */
  window.toggleComments = function(announcementId) {
    const container = document.getElementById(`commentsContainer_${announcementId}`);
    const toggleText = document.getElementById(`toggleText_${announcementId}`);

    if (container.classList.contains('hidden')) {
      container.classList.remove('hidden');
      toggleText.textContent = 'Hide Comments';
      loadComments(announcementId);
    } else {
      container.classList.add('hidden');
      toggleText.textContent = 'Show Comments';
    }
  };

  /* ── Load Comments ────────────────────────────────────────── */
  function loadComments(announcementId) {
    const container = document.getElementById(`commentsContainer_${announcementId}`);
    if (!container) return;

    const announcements = MockData.getAnnouncements();
    const announcement = announcements.find(a => a.id === announcementId);
    if (!announcement) return;

    const comments = announcement.comments || [];

    if (comments.length === 0) {
      container.innerHTML = '<p class="text-sm text-gray-500 dark:text-gray-400 text-center py-4">No comments yet</p>';
      return;
    }

    container.innerHTML = '';
    comments.forEach(comment => {
      const commentEl = renderComment(comment, announcementId);
      container.appendChild(commentEl);
    });
  }

  /* ── Render Comment ───────────────────────────────────────── */
  function renderComment(comment, announcementId) {
    const commentEl = document.createElement('div');
    commentEl.className = 'p-5 md:p-6 rounded-2xl border-2 border-gray-300 dark:border-gray-600 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 shadow-lg hover:shadow-xl transition-all duration-300';
    commentEl.dataset.commentId = comment.id;

    const commenter = MockData.getUserById(comment.user_id);
    const commenterName = commenter ? commenter.username : 'Unknown';
    const commenterInitials = commenter ? App.getAvatarInitials(commenter.firstName, commenter.lastName) : 'U';
    const commenterColor = App.getAvatarColor(comment.user_id);

    const commentDate = new Date(comment.created_at).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    commentEl.innerHTML = `
      <div class="flex items-start gap-4">
        <div class="w-14 h-14 rounded-full ring-4 ring-indigo-500/30 dark:ring-indigo-400/50 bg-gradient-to-br ${commenterColor} flex items-center justify-center text-white text-base font-bold flex-shrink-0 shadow-lg">
          ${commenterInitials}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-3 flex-1 min-w-0">
              <h4 class="font-bold text-indigo-600 dark:text-indigo-400 text-base">${escapeHtml(commenterName)}</h4>
              <span class="text-xs text-gray-500 dark:text-gray-400 font-medium">${commentDate}</span>
            </div>
          </div>
          <p class="mt-3 mb-4 text-gray-800 dark:text-gray-100 font-medium leading-relaxed text-sm md:text-base pl-1">${escapeHtml(comment.text)}</p>
          
          <!-- Reply Form -->
          <form class="replyForm mt-5 flex gap-3 items-center p-4 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800/60 dark:to-gray-900/60 rounded-xl border-2 border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200">
            <div class="w-11 h-11 rounded-full ring-4 ring-indigo-500/30 dark:ring-indigo-400/50 bg-gradient-to-br ${App.getAvatarColor(currentUserId)} flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-lg">
              ${App.getAvatarInitials(user.name.split(' ')[0] || 'U', user.name.split(' ')[1] || '')}
            </div>
            <input type="text" name="reply" placeholder="Write a reply..." required
              class="flex-1 rounded-xl px-4 py-3 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-200 shadow-sm">
            <button type="submit" class="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 active:scale-95">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
              </svg>
              Reply
            </button>
          </form>
          
          <!-- Replies -->
          <div class="repliesWrapper mt-4 space-y-3 pl-4 border-l-2 border-indigo-500/30 dark:border-indigo-400/50">
            ${(comment.replies || []).map(reply => {
              const replier = MockData.getUserById(reply.user_id);
              const replierName = replier ? replier.username : 'Unknown';
              const replierInitials = replier ? App.getAvatarInitials(replier.firstName, replier.lastName) : 'U';
              const replierColor = App.getAvatarColor(reply.user_id);
              const replyDate = new Date(reply.created_at).toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              });
              return `
                <div class="p-4 rounded-xl border-2 border-indigo-500/20 dark:border-indigo-400/30 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900/50 shadow-md hover:shadow-lg transition-all duration-300" data-reply-id="${reply.id}">
                  <div class="flex items-center gap-3 mb-2">
                    <div class="w-10 h-10 rounded-full ring-3 ring-indigo-500/30 dark:ring-indigo-400/50 bg-gradient-to-br ${replierColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-md">
                      ${replierInitials}
                    </div>
                    <div class="flex-1 min-w-0">
                      <p class="font-bold text-indigo-600 dark:text-indigo-400 text-sm">${escapeHtml(replierName)}</p>
                      <p class="text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5">${replyDate}</p>
                    </div>
                  </div>
                  <p class="text-gray-800 dark:text-gray-100 font-medium leading-relaxed text-sm mt-3 pl-1">${escapeHtml(reply.text)}</p>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    // Setup reply form
    const replyForm = commentEl.querySelector('.replyForm');
    replyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      postReply(announcementId, comment.id, replyForm);
    });

    return commentEl;
  }

  /* ── Post Comment ─────────────────────────────────────────── */
  function postComment(announcementId, form) {
    const input = form.querySelector('input[name="comment"]');
    const text = input.value.trim();
    if (!text) return;

    const announcements = MockData.getAnnouncements();
    const announcement = announcements.find(a => a.id === announcementId);
    if (!announcement) return;

    if (!announcement.comments) announcement.comments = [];

    const newComment = {
      id: Date.now(),
      user_id: currentUserId,
      text: text,
      created_at: new Date().toISOString(),
      replies: []
    };

    announcement.comments.push(newComment);
    MockData.saveAnnouncements(announcements);

    input.value = '';
    App.showToast('Comment posted!', 'success');
    loadComments(announcementId);
  }

  /* ── Post Reply ───────────────────────────────────────────── */
  function postReply(announcementId, commentId, form) {
    const input = form.querySelector('input[name="reply"]');
    const text = input.value.trim();
    if (!text) return;

    const announcements = MockData.getAnnouncements();
    const announcement = announcements.find(a => a.id === announcementId);
    if (!announcement) return;

    const comment = announcement.comments?.find(c => c.id === commentId);
    if (!comment) return;

    if (!comment.replies) comment.replies = [];

    const newReply = {
      id: Date.now(),
      user_id: currentUserId,
      text: text,
      created_at: new Date().toISOString()
    };

    comment.replies.push(newReply);
    MockData.saveAnnouncements(announcements);

    input.value = '';
    App.showToast('Reply posted!', 'success');
    loadComments(announcementId);
  }

  /* ── Mark Announcement as Read ────────────────────────────── */
  window.markAnnouncementAsRead = function(announcementId) {
    markAsRead(announcementId);
  };

  function markAsRead(announcementId) {
    const announcements = MockData.getAnnouncements();
    const announcement = announcements.find(a => a.id === announcementId);
    if (!announcement) return;

    if (!announcement.read_by) announcement.read_by = [];
    if (!announcement.read_by.includes(currentUserId)) {
      announcement.read_by.push(currentUserId);
      MockData.saveAnnouncements(announcements);
      App.showToast('Marked as read', 'success');
      loadAnnouncements();
    }
  }

  /* ── Escape HTML ──────────────────────────────────────────── */
  function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
});
