# Demo Sites Structure

## Overview
The admin and member sites are now completely separate with independent data stores.

## Directory Structure

```
demo/                          # Admin Site
├── login.html                 # Admin login (user: admin / pass: admin123)
├── index.html                 # Admin dashboard
├── jobs.html                  # Job management
├── announcements.html         # Announcements
├── view-details.html          # Job details view
├── list-folder.html           # File folders
├── monthly-summary.html       # Reports
└── js/
    ├── mock-data.js          # **ADMIN DATA ONLY** (477 lines)
    ├── app.js
    ├── dashboard.js
    ├── jobs.js
    └── ...

demo/member/                   # Member Site (Separate)
├── login.html                 # Member login portal
├── index.html                 # Member dashboard
├── view-details.html          # Job details with steps & uploads
├── README.md
└── js/
    ├── mock-data.js          # **MEMBER DATA** (with job steps, uploads)
    ├── dashboard.js
    └── view-details.js
```

## Key Changes (Feb 17, 2026)

### Problem Fixed
- Previously: Both sites shared `demo/js/mock-data.js` which caused conflicts
- Issue: Adding member-specific features (job steps, uploads) broke admin site
- Solution: Created separate mock-data.js files with different localStorage keys

### Admin Site (`demo/`)
- **Data File**: `demo/js/mock-data.js` (original, 477 lines)
- **Storage Keys**: `demo_jobs`, `demo_users`, `demo_announcements`, `demo_notifications`
- **Features**: Basic job management, user management, announcements
- **Login**:
  - Username: `admin`
  - Password: `admin123`

### Member Site (`demo/member/`)
- **Data File**: `demo/member/js/mock-data.js` (extended version)
- **Storage Keys**: `member_demo_jobs`, `member_demo_users`, `member_demo_job_steps`, `member_demo_step_uploads`
- **Extra Features**:
  - Job steps tracking (3-6 steps per job)
  - File uploads per step
  - Progress tracking
  - Member-specific job filtering
- **Demo Logins**:
  - Username: `member` / Password: `member123`
  - Username: `john_doe` / Password: `password123`
  - Username: `jane_smith` / Password: `password123`

## Data Independence

### localStorage Separation
The sites use different storage keys to prevent conflicts:

**Admin Keys:**
```javascript
demo_jobs
demo_users
demo_announcements
demo_notifications
demo_initialized
```

**Member Keys:**
```javascript
member_demo_jobs
member_demo_users
member_demo_announcements
member_demo_notifications
member_demo_job_steps
member_demo_step_uploads
member_demo_initialized
```

### Resetting Data
To reset data for either site:

**Admin:**
```javascript
localStorage.clear(); // Then refresh admin login page
```

**Member:**
```javascript
localStorage.removeItem('member_demo_initialized');
localStorage.removeItem('member_demo_jobs');
localStorage.removeItem('member_demo_users');
localStorage.removeItem('member_demo_job_steps');
localStorage.removeItem('member_demo_step_uploads');
// Then refresh member login page
```

## Features Comparison

| Feature | Admin Site | Member Site |
|---------|-----------|-------------|
| Job List | ✅ | ✅ |
| Job Details | ✅ | ✅ |
| Announcements | ✅ | ✅ |
| User Management | ✅ | ❌ |
| Job Creation/Edit | ✅ | ❌ |
| Job Steps | ❌ | ✅ |
| File Uploads | ❌ | ✅ |
| Progress Tracking | ❌ | ✅ |
| Member Filtering | ❌ | ✅ |

## Testing

### Admin Site
1. Open `http://localhost/perocho-proj/demo/login.html`
2. Login with `admin` / `admin123`
3. Verify dashboard, jobs, announcements work
4. Check no errors in console

### Member Site
1. Open `http://localhost/perocho-proj/demo/member/login.html`
2. Login with `member` / `member123`
3. View dashboard showing assigned jobs only
4. Click "View Details" to see job steps
5. Upload files to steps
6. Mark steps as complete

## Nature-Inspired Design Theme

Both sites use the same nature-inspired color palette:

```css
/* Primary Nature Colors */
--nature-green: #2d5a2d      /* Dark forest green */
--nature-light-green: #63A45E /* Moss green */
--nature-brown: #6A3B1F       /* Wood brown */
--nature-gold: #E2A63A        /* Autumn gold */
--nature-light: #E8F5E9       /* Light foliage */
```

## Navigation Between Sites

- Admin login page has a link to Member Portal
- Member site is independent (no link back to admin)
- Use browser navigation to switch between sites

## Development Notes

### Adding New Features to Admin
- Edit `demo/js/mock-data.js`
- Keep it simple (no job steps/uploads)
- Use `demo_` prefix for localStorage keys

### Adding New Features to Member
- Edit `demo/member/js/mock-data.js`
- Can add complex features (steps, uploads, etc.)
- Use `member_demo_` prefix for localStorage keys

### Updating Shared UI Components
If both sites use the same component (e.g., sidebar, cards):
- Update each site's HTML separately
- Or create a shared component file

## Troubleshooting

### Admin site shows no data
- Check browser console for errors
- Verify `demo/js/mock-data.js` is loaded
- Clear localStorage and refresh

### Member site shows no jobs
- Login with correct username (`member`, `john_doe`, or `jane_smith`)
- Check that jobs are assigned to that user
- View `member_demo_jobs` in localStorage

### Sites interfering with each other
- Should not happen - they use different localStorage keys
- If issues persist, test in incognito/private window
- Clear all localStorage and re-initialize both sites

## File History

Backup copies available in `.history/demo/js/` folder:
- `mock-data_20260217102054.js` - Original admin version (477 lines)
- Various timestamps show evolution of the file

---

**Last Updated**: February 17, 2026  
**Status**: ✅ Admin and Member sites fully separated and functional
