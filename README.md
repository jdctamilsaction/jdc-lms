# JDC Tamil Section - Student Portal

> A Progressive Web App for managing student registrations, attendance, exams, and certificates for the Jeddah Dawah Center Tamil Section.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![PWA Ready](https://img.shields.io/badge/PWA-Ready-blueviolet)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?logo=supabase&logoColor=white)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Quick Start](#quick-start)
- [Deployment](#deployment)
  - [GitHub Pages](#github-pages)
  - [Vercel](#vercel)
- [Supabase Setup](#supabase-setup)
- [Default Login Credentials](#default-login-credentials)
- [Configuration Guide](#configuration-guide)
- [File Structure](#file-structure)
- [PWA Install Feature](#pwa-install-feature)
- [Browser Compatibility](#browser-compatibility)
- [Offline Support](#offline-support)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## Features

- **Student Registration** - Register students with photo capture and auto-generated student ID
- **Bulk Import** - Import multiple students from Excel (CSV) files
- **Student List** - View all registered students with search, filter, and pagination
- **Student Profile** - Detailed student profile with academic history and edit capabilities
- **Attendance Management** - Mark and track daily attendance with history
- **Exam Management** - Create exams, enter marks, view results, and issue reports
- **Certificate Generator** - Auto-generate completion certificates with print/export support
- **Dashboard Analytics** - Real-time student count, pass/fail statistics, and batch analytics
- **WhatsApp Notifications** - Send marks, attendance, and certificate notifications via WhatsApp
- **Email Reports** - Email student reports and certificates via EmailJS
- **Backup & Restore** - Full database export/import as JSON for data safety
- **PDF Export** - Generate and download PDF reports and mark sheets
- **Progressive Web App** - Installable on mobile and desktop, works offline
- **Supabase Cloud Sync** - Optional cloud database sync with localStorage fallback
- **Multi-batch Support** - Separate student records by course batch
- **Dark/Light Theme** - Auto theme switching based on system preference

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| HTML5 | Semantic markup and structure |
| CSS3 | Custom styling with CSS variables and animations |
| Vanilla JavaScript (ES6+) | Application logic, no frameworks |
| Supabase | Cloud database and authentication |
| localStorage | Offline data persistence and fallback |
| Service Worker | Offline support and caching (PWA) |
| Web App Manifest | PWA installability |
| jsPDF & AutoTable | PDF generation and export |
| SheetJS | Excel/CSV import and export |
| EmailJS | Email sending from client-side |
| CallMeBot API | WhatsApp messaging integration |
| Chart.js | Data visualization and analytics |
| Canvas API | Photo capture and certificate generation |

---

## Quick Start

This is a **static single-page application** - no build step is required.

### Option A: Direct File Open

Simply open `index.html` in any modern web browser.

### Option B: Local Server (Recommended)

```bash
# Clone or download the project
cd jdc-tamil-portal

# Using npm ( installs serve locally )
npm install
npm start

# Or using Python 3
python -m http.server 3000

# Or using Node.js directly
npx serve . -l 3000

# Or using PHP
php -S localhost:3000
```

Then open `http://localhost:3000` in your browser.

---

## Deployment

### GitHub Pages

Deploy the portal for free using GitHub Pages:

**Step 1: Create a Repository**
- Go to [GitHub](https://github.com) and create a new repository
- Name it `jdc-tamil-portal` (or any name you prefer)
- Make it **Public** for GitHub Pages free hosting

**Step 2: Push Your Code**
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: JDC Tamil Portal v2.0.0"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to main branch
git push -u origin main
```

**Step 3: Enable GitHub Pages**
- Go to your repository on GitHub
- Navigate to **Settings** > **Pages**
- Under "Source", select **Deploy from a branch**
- Select the `main` branch and `/` (root) folder
- Click **Save**

**Step 4: Access Your Site**
- Your portal will be available at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`
- Wait 1-2 minutes for the deployment to complete

**Note for SPA Routing:**
GitHub Pages does not natively support SPA routing. To handle this:
1. Copy `index.html` to `404.html` in your repository root
2. This ensures all routes redirect to the SPA

```bash
cp index.html 404.html
git add 404.html
git commit -m "Add 404.html for SPA routing"
git push
```

**Optional: Use GitHub Actions for auto-deployment**
The project already includes a `.github/workflows/deploy.yml` file for automatic deployment on every push to main.

---

### Vercel

Deploy the portal with one click using Vercel:

**Option 1: Vercel CLI (Recommended)**

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod

# Or use the npm script
npm run deploy:vercel
```

**Option 2: Vercel Dashboard**

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **Add New...** > **Project**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: `Other`
   - **Output Directory**: `.` (root)
   - **Build Command**: Leave empty (static site)
5. Click **Deploy**

**Option 3: One-Click Deploy**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/jdc-tamil-portal)

The included `vercel.json` file handles:
- SPA routing (all routes serve `index.html`)
- Service worker headers (no-cache)
- Manifest JSON CORS headers
- Long-term caching for static assets (images, fonts)

---

## Supabase Setup

Supabase provides optional cloud database sync. If not configured, the app gracefully falls back to localStorage.

### Step 1: Create a Supabase Project

1. Go to [Supabase](https://supabase.com) and sign up/login
2. Click **New Project**
3. Choose your organization, name it `jdc-tamil-portal`
4. Set a secure database password
5. Choose a region close to your users (e.g., `Singapore` for Middle East/Asia)
6. Click **Create new project**

### Step 2: Get Project Credentials

1. Go to **Project Settings** (gear icon) > **API**
2. Copy the following values:
   - **Project URL** (e.g., `https://abcdefgh12345678.supabase.co`)
   - **anon/public** API key (starts with `eyJ...`)

### Step 3: Create Database Tables

Go to the **SQL Editor** and run the following SQL:

```sql
-- Students table
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    student_id VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    father_name VARCHAR(255),
    contact VARCHAR(50),
    address TEXT,
    enrollment_date DATE,
    photo TEXT,
    batch VARCHAR(100) DEFAULT 'Batch 1',
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Attendance table
CREATE TABLE attendance (
    id SERIAL PRIMARY KEY,
    student_id VARCHAR(50) REFERENCES students(student_id),
    date DATE NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('present', 'absent')),
    batch VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Exams table
CREATE TABLE exams (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    batch VARCHAR(100),
    total_marks NUMERIC DEFAULT 100,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Marks table
CREATE TABLE marks (
    id SERIAL PRIMARY KEY,
    exam_id INTEGER REFERENCES exams(id),
    student_id VARCHAR(50) REFERENCES students(student_id),
    marks NUMERIC NOT NULL,
    remarks TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (optional, for authenticated users)
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE marks ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all operations (for open access)
CREATE POLICY "Allow all" ON students FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON attendance FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON exams FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON marks FOR ALL USING (true) WITH CHECK (true);
```

### Step 4: Configure the App

Open `index.html` or the configuration section in the app and enter:

```javascript
// Supabase Configuration
const SUPABASE_URL = 'https://your-project-url.supabase.co';
const SUPABASE_KEY = 'your-anon-public-key';
```

Or enter these in the **Settings > Supabase** section within the app UI.

### Step 5: Test the Connection

1. Open the app
2. Go to **Settings > Supabase**
3. Enter your credentials
4. Click **Test Connection**
5. If successful, click **Enable Cloud Sync**

---

## Default Login Credentials

The portal includes a default admin account for initial access:

| Role | Username | Password | Description |
|------|----------|----------|-------------|
| Admin | `admin` | `jdc@2024` | Full access to all features |

**Important:**
- Change the default password after first login
- Go to **Settings > Security** to update credentials
- The password is stored securely using localStorage encryption

---

## Configuration Guide

### EmailJS Configuration (for Email Reports)

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an **Email Service** (Gmail, Outlook, etc.)
3. Create an **Email Template** for student reports
4. Get your credentials:
   - **Service ID**
   - **Template ID**
   - **Public Key**
5. Enter these in **Settings > Email** within the app

### CallMeBot Configuration (for WhatsApp Messages)

1. Get your API key from [CallMeBot](https://www.callmebot.com/blog/free-api-whatsapp-messages/)
2. Open WhatsApp and send a message to `+34 644 52 66 93` with `I allow callmebot to send me messages`
3. Receive your personal API key
4. Enter the API key in **Settings > WhatsApp** within the app

**Format:** Messages are sent as WhatsApp notifications with student name, marks, and attendance details.

### General Settings

| Setting | Description | Default |
|---------|-------------|---------|
| Organization Name | Display name on certificates and reports | "Jeddah Dawah Center" |
| Organization Subtitle | Tamil section subtitle | "Tamil Section" |
| Default Batch | Default batch for new students | "Batch 1" |
| Pass Percentage | Minimum marks to pass exams | 50% |
| Theme | UI color theme | System default |

---

## File Structure

```
jdc-tamil-portal/
|
|-- index.html              # Main HTML file (single-page app)
|-- manifest.json           # PWA manifest
|-- service-worker.js       # Offline support and caching
|-- robots.txt              # Search engine crawler instructions
|-- sitemap.xml             # SEO sitemap
|
|-- vercel.json             # Vercel deployment configuration
|-- package.json            # Project metadata and scripts
|-- .gitignore              # Git ignore rules
|-- README.md               # This file
|
|-- jdc_logo.png            # Main JDC logo (used for icon generation)
|
|-- assets/
|   |-- css/
|   |   |-- styles.css      # Main stylesheet
|   |   |-- dark-theme.css  # Dark mode overrides
|   |   |-- print.css       # Print-specific styles
|   |
|   |-- js/
|   |   |-- app.js          # Main application logic
|   |   |-- db.js           # Database layer (localStorage + Supabase)
|   |   |-- pdf-export.js   # PDF generation utilities
|   |   |-- email-service.js # EmailJS integration
|   |   |-- whatsapp-service.js # CallMeBot integration
|   |   |-- pwa.js          # PWA registration and install
|   |   |-- utils.js        # Helper utilities
|   |
|   |-- fonts/
|   |   |-- (custom fonts for Tamil/Arabic text)
|   |
|   |-- sounds/
|   |   |-- notification.mp3  # Notification sound
|   |   |-- success.mp3       # Success sound
|   |
|   |-- templates/
|   |   |-- certificate-template.html # Certificate HTML template
|   |
|   |-- data/
|   |   |-- default-data.json     # Default student data for demo
|   |   |-- tamil-cities.json     # Tamil Nadu cities list
|   |   |-- countries.json        # Country codes list
|   |
|   |-- images/
|       |-- favicon.ico
|       |-- og-image.png          # Social media preview image
|
|-- icons/
|   |-- .gitkeep              # Keeps directory tracked by git
|   |-- README.md             # Icon generation instructions
|   |-- icon-192x192.png      # PWA icon (192x192)
|   |-- icon-512x512.png      # PWA icon (512x512)
|   |-- apple-touch-icon.png  # iOS home screen icon (180x180)
|
|-- .github/
    |-- workflows/
        |-- deploy.yml        # GitHub Actions auto-deployment
```

---

## PWA Install Feature

The portal can be installed as a native-like app on supported devices.

### How to Install

**On Desktop (Chrome/Edge):**
1. Open the portal in Chrome or Edge browser
2. Look for the **Install** icon in the address bar (or go to Menu > Install)
3. Click **Install** to add to desktop

**On Android:**
1. Open the portal in Chrome
2. Tap the **menu (3 dots)** > **Add to Home Screen**
3. Tap **Install** when prompted

**On iOS:**
1. Open the portal in Safari
2. Tap the **Share** button
3. Scroll down and tap **Add to Home Screen**
4. Tap **Add**

### What You Get After Install

- **App icon** on home screen / desktop
- **Full-screen mode** without browser UI
- **Offline support** - works without internet after first load
- **Native app feel** with splash screen and smooth transitions
- **Automatic updates** when the app is updated online

### PWA Specifications

| Feature | Support |
|---------|---------|
| Offline functionality | Yes - full offline mode via Service Worker |
| Background sync | Yes - data syncs when connection restored |
| Push notifications | No (not implemented) |
| App shell architecture | Yes |
| Install prompt | Yes - custom install banner |

---

## Browser Compatibility

| Browser | Version | Status | Notes |
|---------|---------|--------|-------|
| Chrome | 90+ | Fully Supported | Best experience |
| Edge | 90+ | Fully Supported | Best experience |
| Firefox | 88+ | Supported | Minor CSS differences |
| Safari | 14+ | Supported | PWA install via "Add to Home Screen" |
| Opera | 76+ | Supported | - |
| Samsung Internet | 14+ | Supported | - |

**Mobile Browsers:**

| Browser | Version | Status |
|---------|---------|--------|
| Chrome Android | 90+ | Fully Supported |
| Safari iOS | 14+ | Supported |
| Samsung Internet | 14+ | Supported |

**Not Supported:**
- Internet Explorer (all versions)
- Opera Mini
- Browsers with JavaScript disabled

---

## Offline Support

The portal is fully functional offline thanks to the Service Worker:

**What works offline:**
- Viewing all student records
- Adding new students (syncs when online)
- Marking attendance
- Creating and viewing exams
- Generating certificates
- Viewing dashboard analytics

**What requires internet:**
- Supabase cloud sync
- Email sending (EmailJS)
- WhatsApp messaging (CallMeBot)
- Initial app load (after that, cached)

**How it works:**
1. On first load, all static assets are cached
2. All data is stored in localStorage (primary) and optionally Supabase
3. When offline, changes are stored locally
4. When back online, data automatically syncs to Supabase (if configured)

---

## Troubleshooting

### Common Issues

**Issue: App shows blank page**
- Ensure you're using a modern browser (Chrome 90+, Firefox 88+, Safari 14+)
- Check browser console for JavaScript errors
- Try clearing browser cache and reloading

**Issue: Data not syncing to Supabase**
- Verify Supabase URL and API key in Settings
- Check internet connection
- Verify Supabase project is active (not paused)
- Check browser console for Supabase errors

**Issue: PDF export not working**
- PDF export requires the jsPDF library (loaded via CDN)
- Check internet connection for first-time CDN load
- Ensure popups are not blocked for PDF generation

**Issue: Cannot install PWA**
- Ensure the site is served over HTTPS (required for PWA)
- Check that manifest.json and service-worker.js are accessible
- On iOS, must use Safari for installation

**Issue: WhatsApp messages not sending**
- Verify CallMeBot API key is correct
- Ensure you have sent the activation message to CallMeBot
- Check that the phone number format is correct (with country code)

**Issue: Email not sending**
- Verify EmailJS credentials (Service ID, Template ID, Public Key)
- Check EmailJS dashboard for sending limits
- Verify email template is configured correctly

### Getting Help

If you encounter issues not covered here:

1. Check the browser developer console (F12) for error messages
2. Verify all configuration values are correct
3. Ensure you're using a supported browser and version
4. Try the app in an incognito/private window

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m "Add new feature"`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- Jeddah Dawah Center for supporting the Tamil Section education initiative
- Supabase for providing an excellent open-source Firebase alternative
- All contributors and volunteers who helped build and test this portal

---

**Built with care for the JDC Tamil Section community.**

For support or questions, please contact the JDC Tamil Section IT team.
