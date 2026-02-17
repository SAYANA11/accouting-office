# DREAM ALL — Admin Dashboard Demo

A fully static, frontend-only replica of a production PHP/MySQL admin dashboard, built as a portfolio showcase piece. All CRUD operations, data visualizations, and interactive workflows are simulated using JavaScript and `localStorage`.

## ✨ Features

### 🔐 Authentication
- **Login Page** with demo credentials displayed on screen
- Session management using `sessionStorage`
- Logout functionality with redirect to login

### 📊 Dashboard & Analytics
| Page | Description |
|---|---|
| **Dashboard** | Summary cards, doughnut chart (status breakdown), line chart (monthly trend), upcoming deadlines table |
| **Monthly Summary** | Month-picker driven stats, status doughnut, department bar chart, filtered job table |

### 📁 Job Management
| Page | Description |
|---|---|
| **Jobs** | Full CRUD table with search, filter by status, sort, pagination, edit modal, archive-delete |
| **Add Job** | Multi-field form with dynamic dropdowns populated from mock constants |
| **Pending Requests** | Review queue with Approve / Reject actions and confirmation dialogs |
| **Archive** | Restore or permanently delete archived jobs |
| **List of Projects** | Jobs grouped by project folders with visual cards showing stats |
| **Recurring Jobs** | Scheduled/repeating jobs with frequency management (Weekly, Monthly, Quarterly, Yearly) |

### 👥 User Management
| Page | Description |
|---|---|
| **Members** | User directory with search, avatar initials, detail modal showing assigned jobs |
| **Create Account** | User registration form with role assignment and department selection |

### 📢 Communication
| Page | Description |
|---|---|
| **Announcements** | Card grid with create/edit modal, pin/unpin, contextual menus |

### 📤 Secure File Transfer
| Page | Description |
|---|---|
| **Send Files** | Multi-file upload form with recipient selection |
| **Inbox** | Received file transfers with unread indicators |
| **Files Received** | Downloadable file list with sender info |
| **Sent Files** | Transfer history with delivery status tracking |

## 🎨 Design System

- **Dark mode** toggle persisted in `localStorage`
- **Responsive** — works on desktop, tablet, and mobile; sidebar collapses to overlay on small screens
- **Dropdown menus** for Users and File Transfer sections in sidebar
- **Custom confirm dialogs** replace native `window.confirm` with animated overlay modals
- **Toast notifications** for success/error/warning feedback
- **Realistic mock data** — 48 jobs across 6 statuses, 10 team members, 5 announcements, seeded on first visit

## 🚀 Tech Stack

- **HTML5** — semantic markup, no templating engine
- **Tailwind CSS** (CDN) — utility-first styling with dark-mode support (`class` strategy)
- **Chart.js** (CDN) — responsive canvas charts
- **Vanilla JavaScript** — IIFE module pattern, zero dependencies
- **localStorage** — persists all data between sessions
- **sessionStorage** — manages authentication state

## 📦 Getting Started

### Demo Credentials
```
Username: Admin  (or admin, or demo)
Password: admin123  (or demo123)
```

### Running the Demo

No build step required. Open any of the HTML files in a browser:

```bash
# Option 1 – double-click login.html

# Option 2 – local server (avoids potential CORS with ES modules)
npx serve .           # Node
python -m http.server  # Python
php -S localhost:8000   # PHP
```

If you are running XAMPP, the demo is accessible at:

```
http://localhost/perocho-proj/demo/login.html
```

## 📂 Project Structure

```
demo/
├── login.html                # Authentication page
├── index.html                # Dashboard
├── monthly-summary.html      # Monthly analytics
├── jobs.html                 # Jobs table
├── add-job.html              # Create job form
├── pending-requests.html     # Approval queue
├── archive.html              # Deleted jobs
├── list-folder.html          # Project folders
├── recurring-jobs.html       # Scheduled jobs
├── members.html              # User directory
├── account.html              # Create account
├── announcements.html        # Announcements CRUD
├── send-file.html            # File upload
├── inbox.html                # File inbox
├── files-received.html       # Received files
├── sent-files.html           # Sent files history
├── css/
│   └── styles.css            # Custom animations, scrollbar, glass-card styles
├── js/
│   ├── mock-data.js          # Seed data & CRUD helpers (localStorage backed)
│   ├── app.js                # Sidebar, navbar, dark mode, toasts, confirm dialog, auth
│   ├── dashboard.js          # Dashboard charts & stats
│   ├── monthly-summary.js    # Monthly analytics
│   ├── jobs.js               # Jobs table logic
│   ├── add-job.js            # New-job form logic
│   ├── pending-requests.js   # Approve / reject queue
│   ├── archive.js            # Archive management
│   ├── list-folder.js        # Project folder view
│   ├── recurring-jobs.js     # Recurring jobs management
│   ├── members.js            # Members directory
│   ├── account.js            # Account creation
│   ├── announcements.js      # Announcements CRUD
│   ├── send-file.js          # File sending
│   ├── inbox.js              # Inbox view
│   ├── files-received.js     # Received files
│   └── sent-files.js         # Sent files history
└── README.md
```

## 🔄 Resetting Data

All data lives in `localStorage`. To reset the demo to its initial state:

```js
// In browser console
localStorage.clear();
sessionStorage.clear();
location.reload();
```

## 📝 License

This project is a portfolio demo and is not affiliated with any client or company. All names, data, and entities are fictional.

## 🎯 Use Cases

Perfect for:
- Portfolio demonstrations
- UI/UX showcases
- Frontend interviews
- Client presentations
- Design system documentation
