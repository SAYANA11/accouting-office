/**
 * account.js
 * Handles user account creation form
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    MockData.init();
    App.initLayout();

    // Populate department dropdown
    const deptSelect = document.getElementById('department');
    MockData.DEPARTMENTS.forEach(dept => {
      const opt = document.createElement('option');
      opt.value = dept;
      opt.textContent = dept;
      deptSelect.appendChild(opt);
    });

    // Form submission
    document.getElementById('accountForm').addEventListener('submit', function (e) {
      e.preventDefault();

      const firstName = document.getElementById('firstName').value.trim();
      const lastName = document.getElementById('lastName').value.trim();
      const email = document.getElementById('email').value.trim();
      const role = document.getElementById('role').value;
      const department = document.getElementById('department').value;
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirmPassword').value;

      // Validation
      if (password !== confirmPassword) {
        App.showToast('Passwords do not match!', 'error');
        return;
      }

      // Create new user object
      const newUser = {
        user_id: MockData.getUsers().length + 1,
        firstName,
        lastName,
        email,
        role,
        department: department || 'Unassigned',
        dateCreated: new Date().toISOString().split('T')[0],
        profile_img: null
      };

      // Add user (in real app this would be saved to DB)
      const users = MockData.getUsers();
      users.push(newUser);
      localStorage.setItem('demo_users', JSON.stringify(users));

      App.showToast(`Account created successfully for ${firstName} ${lastName}!`, 'success');
      
      // Reset form after brief delay
      setTimeout(() => {
        e.target.reset();
      }, 1000);
    });
  });
})();
