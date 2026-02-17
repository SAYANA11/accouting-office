/**
 * Send File — Member Portal
 * File transfer compose form
 */
(() => {
  const user = App.getUser();
  if (!user) return;

  // Populate recipient dropdown (all members except self)
  const recipientSelect = document.getElementById("recipient");
  const members = MockData.getUsers().filter(u => u.role === "Member" && u.user_id !== user.userId);
  recipientSelect.innerHTML = `<option value="">Select Recipient</option>` +
    members.map(m => `<option value="${m.user_id}">${m.firstName} ${m.lastName}</option>`).join("");

  // File input handling
  const fileInput = document.getElementById("fileInput");
  const dropzone = document.getElementById("dropzone");
  const fileLabel = document.getElementById("file-label");
  let selectedFile = null;

  dropzone.addEventListener("click", () => fileInput.click());
  dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("border-emerald-500", "bg-emerald-50", "dark:bg-emerald-900/10"); });
  dropzone.addEventListener("dragleave", () => { dropzone.classList.remove("border-emerald-500", "bg-emerald-50", "dark:bg-emerald-900/10"); });
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("border-emerald-500", "bg-emerald-50", "dark:bg-emerald-900/10");
    if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
  });
  fileInput.addEventListener("change", () => { if (fileInput.files.length) handleFile(fileInput.files[0]); });

  function handleFile(file) {
    selectedFile = file;
    fileLabel.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
    fileLabel.classList.remove("hidden");
  }

  // Form submit
  document.getElementById("sendFileForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const recipientId = parseInt(recipientSelect.value);
    const subject = document.getElementById("subject").value.trim();

    if (!recipientId || !subject || !selectedFile) {
      App.showToast("Please fill in all required fields and attach a file", "warning");
      return;
    }

    MockData.sendFileTransfer({
      from_user: user.userId,
      to_user: recipientId,
      subject,
      message: document.getElementById("message").value.trim(),
      file_name: selectedFile.name,
      file_size: selectedFile.size
    });

    App.showToast("File sent successfully!", "success");
    e.target.reset();
    selectedFile = null;
    fileLabel.classList.add("hidden");
  });
})();
