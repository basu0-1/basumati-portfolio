# Basumati Pradhan — Portfolio Documentation

A beginner-friendly maintenance and customization guide for your personal portfolio website.

---

## 1. Project Overview & Technologies Used

This portfolio is a responsive, single-page web application designed to present your profile, education, technical skills, internship experience, projects, certifications, achievements, and contact links to recruiters and hiring managers.

All content is separated from UI components and stored inside typed TypeScript files under `src/data/`, so you can update your career information without modifying React layout code.

### Technology Stack

| Technology | Role in This Project | Source / Config |
|---|---|---|
| **React (`^19.3.1`)** | Component-based UI | `src/App.tsx`, `src/components/`, `src/sections/` |
| **TypeScript (`~7.0.2`)** | Type-safe data and components | `tsconfig.json`, `tsconfig.app.json`, `src/types/portfolio.ts` |
| **Vite (`^8.4.0`)** | Fast local dev server & production bundler | `vite.config.ts` |
| **Tailwind CSS (`^4.3.5`)** | Utility-first responsive styling | `@tailwindcss/vite` in `vite.config.ts`, `src/index.css` |
| **Lucide Icons (`^1.91.0`)** | UI icons (plus custom `SocialIcons.tsx` for GitHub/LinkedIn) | `src/components/` & `src/sections/` |
| **Oxlint (`^1.94.0`)** | Fast JavaScript/React/TypeScript linting | `.oxlintrc.json` |

---

## 2. Complete Folder and File Structure

```text
basumati-portfolio/
├── public/                         # Static files served directly from "/"
│   ├── certificates/               # Place certificate PDFs or images here
│   ├── images/                     # Place project screenshots here
│   ├── resume/                     # Place your resume PDF here
│   ├── favicon.svg                 # Browser tab icon
│   └── icons.svg                   # Default Vite asset
├── src/
│   ├── assets/                     # Default Vite starter assets
│   ├── components/                 # Reusable UI building blocks
│   │   ├── CertificateModal.tsx    # Accessible PDF/image preview modal
│   │   ├── Footer.tsx              # Bottom bar with social & back-to-top links
│   │   ├── Navbar.tsx              # Sticky desktop & mobile navigation bar
│   │   ├── ProjectCard.tsx         # Individual project card
│   │   ├── SectionHeader.tsx       # Consistent section heading block
│   │   ├── SocialIcons.tsx         # GitHub & LinkedIn SVG icons
│   │   └── ThemeToggle.tsx         # Dark/Light mode button
│   ├── context/                    # React state providers
│   │   ├── themeContext.ts         # Theme context, storage key & useTheme()
│   │   └── ThemeProvider.tsx       # Theme state, localStorage & OS sync
│   ├── data/                       # Centralized portfolio content (EDIT HERE)
│   │   ├── achievements.ts         # Scholarships & hackathons
│   │   ├── certifications.ts       # Courses & certificates
│   │   ├── education.ts            # Degree & academic info
│   │   ├── experience.ts           # Internships & work experience
│   │   ├── index.ts                # Re-exports + hasValue() helper
│   │   ├── personal.ts             # Name, bio, interests, resume & contact links
│   │   ├── projects.ts             # Portfolio projects
│   │   └── skills.ts               # Categorized technical skills
│   ├── sections/                   # Page sections rendered in App.tsx
│   │   ├── AboutSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   ├── CertificationsSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── SkillsSection.tsx
│   ├── styles/
│   │   └── theme.css               # Dark & Light CSS color variables + focus styles
│   ├── types/
│   │   └── portfolio.ts            # TypeScript interfaces for all data files
│   ├── App.css                     # Default starter stylesheet
│   ├── App.tsx                     # Main page layout & section order
│   ├── index.css                   # Tailwind CSS import & @theme token mapping
│   └── main.tsx                    # React entry point wrapped with ThemeProvider
├── .gitignore
├── .oxlintrc.json                  # Linter rules
├── CHANGELOG.md                    # Chronological record of project changes
├── DECISIONS.md                    # Architectural & design decisions
├── DOCUMENTATION.md                # This guide
├── PROJECT_STATUS.md               # Progress & pending tasks tracker
├── README.md                       # Repository overview
├── index.html                      # HTML shell + anti-flicker theme script
├── package.json                    # Dependencies & npm scripts
├── package-lock.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## 3. Prerequisites and Installation Instructions

### Required Software
1. **Node.js (LTS version)** — includes `npm`.
2. **Git** — for version control.
3. **Visual Studio Code** (recommended editor) with helpful extensions:
   - Tailwind CSS IntelliSense
   - Prettier - Code formatter
   - ESLint / Oxc extensions
4. **A modern browser** (Google Chrome, Microsoft Edge, or Firefox).

### Installing Project Dependencies
1. Open VS Code and go to **File → Open Folder…**, then select `basumati-portfolio`.
2. Open the integrated terminal (**Terminal → New Terminal**).
3. Run:

```bash
npm install
```

This installs all packages listed in `package.json` into `node_modules/`.

---

## 4. How to Run the Project Locally

Start the Vite development server:

```bash
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173/`). Open it in your browser. Any edits you save in `src/` will automatically refresh in the browser.

To check code quality with the linter at any time:

```bash
npm run lint
```

---

## 5. How to Build and Preview the Production Version

Before pushing updates or deploying, run the production build:

```bash
npm run build
```

Under the hood, `package.json` runs `tsc -b && vite build`:
1. `tsc -b` checks all TypeScript types across `src/` and catches missing required fields or typos.
2. `vite build` bundles the optimized HTML, CSS, and JavaScript into the `dist/` folder.

To test the exact production bundle locally before deploying:

```bash
npm run preview
```

Open the preview URL printed in the terminal (typically `http://localhost:4173/`) and inspect desktop and mobile layouts.

---

## 6. Updating Personal Info, About, Education, Skills & Experience

### Personal Info & About Section (`src/data/personal.ts`)
Open `src/data/personal.ts` and edit `personalInfo`:
- `name`: Your display name (also used for initials in the Navbar and LinkedIn label in Contact).
- `headline`: Short subtitle shown under your name in the Hero section.
- `location`: Shown in the Hero pill and Footer.
- `about`: Array of strings—each string renders as a separate paragraph in `AboutSection.tsx`.
- `focusAreas`: Array of tags shown under **Core Areas of Interest** in `AboutSection.tsx`.
- `interests`: Array of personal interests (e.g., `['Singing', 'Painting']`).

### Education (`src/data/education.ts`)
Open `src/data/education.ts` and update objects inside `educationList`:
- Required fields: `id`, `degree`, `field`, `institution`, `location`, `duration`, `currentYear`, `cgpa`.
- Each item renders as a card in `EducationSection.tsx`.

### Skills (`src/data/skills.ts`)
Open `src/data/skills.ts` and edit `skillCategories`:
- Each category has `id`, `category` (heading), and `skills` (array of skill names).
- Note: `SkillsSection.tsx` chooses an icon based on `id` (`programming`, `data-science`, `machine-learning`, `ai-development`, `databases`, and defaults to a wrench icon for any new category `id`).

### Experience (`src/data/experience.ts`)
Open `src/data/experience.ts` and edit `experienceList`:
- Fields: `id`, `role`, `organization`, `location` (optional), `period`, `summary`, `responsibilities` (array of bullet points).
- Add new roles at the top of `experienceList` so the newest role appears first (the Hero Snapshot card reads `experienceList[0]`).

---

## 7. Adding, Editing, Removing Projects & Screenshots

Open `src/data/projects.ts` and edit `projectsList`.

### Project Fields (`ProjectItem` in `src/types/portfolio.ts`)
- `id`: Unique string identifier (e.g., `'edushield-ai'`).
- `title`: Project name.
- `subtitle`: *(Optional)* Short tagline. Note: `ProjectCard.tsx` automatically hides `subtitle` if it matches `description` (ignoring trailing periods) so text is never duplicated.
- `description`: Short summary of the project.
- `features`: Array of bullet points (leave `[]` to hide the list).
- `technologies`: Array of technology tags (leave `[]` to hide tags).
- `github`: *(Optional)* Full GitHub repository URL, or `''` to hide the Source Code button.
- `demo`: *(Optional)* Live URL, or `''` to hide the Live Demo button.
- `image`: *(Optional)* Screenshot path, or `''` to show a clean placeholder graphic.

### Adding a Project Screenshot
1. Save your screenshot inside `public/images/` (for example, `public/images/edushield-ai.png`). Use lowercase filenames without spaces when possible.
2. In `src/data/projects.ts`, set:
   ```ts
   image: '/images/edushield-ai.png',
   ```
   *(Notice the path starts with `/images/...`, **not** `/public/images/...`, because Vite serves `public/` at the site root `/`.)*

### Removing a Project
Delete its object block `{ ... },` from `projectsList` in `src/data/projects.ts` and save.

---

## 8. Adding Certificates, Previews, Dates & Verification Links

Open `src/data/certifications.ts` and edit `certificationsList`.

### Certificate Fields (`CertificationItem` in `src/types/portfolio.ts`)
- `id`: Unique string ID.
- `title`: Certificate or course title.
- `issuer`: Issuing organization (e.g., `'IBM'`, `'Cisco Networking Academy'`).
- `issueDate`: *(Optional)* e.g., `'December 2026'`, or `''` to omit.
- `credentialId`: *(Optional)* Credential ID string, or `''` to omit.
- `verificationUrl`: *(Optional)* Official verification link, or `''` to hide the **Verify** button.
- `file`: *(Optional)* Path inside `public/certificates/`, or `''` to hide the **Preview** button.
- `fileType`: *(Optional)* `'pdf'` or `'image'`. If omitted, `CertificationsSection.tsx` and `CertificateModal.tsx` detect `.pdf` vs `.png/.jpg/.jpeg/.webp/.gif/.svg` automatically from the filename.

### Adding a Certificate PDF or Image
1. Place the file in `public/certificates/` (e.g., `public/certificates/ibm-python-ds.pdf` or `.png`).
2. Update the entry in `src/data/certifications.ts`:
   ```ts
   {
     id: 'ibm-python-for-data-science',
     title: 'Python for Data Science',
     issuer: 'IBM',
     issueDate: 'Month Year',
     credentialId: 'YOUR_CREDENTIAL_ID',
     verificationUrl: 'https://...',
     file: '/certificates/ibm-python-ds.pdf',
   }
   ```
3. Clicking **Preview** opens `CertificateModal.tsx` with an embedded PDF viewer or full-size image, an **Open File** link, a **Verify Credential** button (if set), and `Escape` / close-button keyboard support.

---

## 9. Updating Achievements & Hackathons

Open `src/data/achievements.ts` and edit `achievementsList`:
- `id`: Unique string ID.
- `title`: Honor or event name.
- `category`: `'scholarship' | 'hackathon' | 'award'` (controls the card icon: `Award` for scholarships, `Trophy` otherwise).
- `role`, `organization`, `year`, `description`: All optional; any empty or omitted fields are cleanly skipped by `AchievementsSection.tsx`.

---

## 10. Adding or Replacing the Resume PDF

1. Place your resume PDF inside `public/resume/` (for example, `public/resume/Basumati Pradhan_Resume(1).pdf`).
2. Open `src/data/personal.ts` and update `resumeFile`:
   ```ts
   resumeFile: '/resume/Basumati Pradhan_Resume(1).pdf',
   resumeDownloadName: 'Basumati Pradhan_Resume(1).pdf',
   ```
3. Save the file. Once `resumeFile` is non-empty, the **Resume** button in `Navbar.tsx` and **Download Resume** button in `HeroSection.tsx` appear automatically.
4. To replace your resume later, swap the PDF inside `public/resume/` (keeping the same filename, or updating `resumeFile` to match the new filename) and test the download button locally.

---

## 11. Updating Email, GitHub, and LinkedIn Links

Open `src/data/personal.ts` and update:
- `email`
- `github`
- `linkedin`

`HeroSection.tsx`, `ContactSection.tsx`, and `Footer.tsx` all read directly from `personalInfo`, so updating `src/data/personal.ts` updates every link across the entire website in one place.

---

## 12. How the Dark/Light Theme Works & Customizing Colors

### How Theme Switching Works
1. **Before React loads (`index.html`)**: An inline script in `<head>` reads `localStorage.getItem('basumati-portfolio-theme')`. If no preference is saved yet, it checks `window.matchMedia('(prefers-color-scheme: light)').matches`; otherwise it defaults to `'dark'`. It immediately sets `data-theme` on `<html>` to prevent a light/dark flash on load.
2. **Runtime (`src/context/ThemeProvider.tsx` & `src/context/themeContext.ts`)**: `ThemeProvider` wraps the app in `src/main.tsx`. Clicking `ThemeToggle.tsx` switches between `'dark'` and `'light'`, updates `data-theme`, and saves your choice in `localStorage`.

### Customizing Theme Colors
Open `src/styles/theme.css`:
- Edit `:root, [data-theme='dark']` for Dark mode colors (`--background`, `--surface`, `--surface-elevated`, `--border`, `--primary`, `--primary-hover`, `--accent`, `--text`, `--text-muted`).
- Edit `[data-theme='light']` for Light mode colors.
- These CSS variables are automatically mapped to Tailwind utilities (`bg-background`, `bg-surface`, `text-text`, `text-primary`, `text-accent`, `border-border`, etc.) in `src/index.css` via `@theme inline`.

Always verify text readability and contrast in **both** themes after changing colors.

---

## 13. Troubleshooting Common Errors

| Problem | Likely Cause | Fix |
|---|---|---|
| `npm run dev` fails or module not found | Dependencies not installed or outdated | Run `npm install` inside `basumati-portfolio/` |
| Image or PDF shows 404 / blank | Wrong path or missing `/images/` / `/certificates/` prefix | Ensure the file is in `public/...` and the data path starts with `/` (e.g. `/images/pic.png`, not `/public/images/pic.png`) |
| Resume button is hidden | `resumeFile` in `src/data/personal.ts` is `''` | Place the PDF in `public/resume/` and set `resumeFile` to `/resume/your-file.pdf` |
| `npm run build` fails with TypeScript error | Missing required field or typo in `src/data/*.ts` | Read the file and line number in the terminal error and match `src/types/portfolio.ts` |
| `npm run lint` warns on `react/only-export-components` | Exporting non-component helper from a `.tsx` file | Keep non-component helpers in `.ts` files (like `src/context/themeContext.ts`) |
| Theme change doesn't reset on first-visit test | Previous choice saved in browser `localStorage` | Clear `basumati-portfolio-theme` in Browser DevTools → Application → Local Storage |

---

## 14. Preparing for GitHub and Free Deployment

### Pre-Push Checklist
1. Confirm `npm run lint` and `npm run build` both pass with 0 errors.
2. Check that no private files, `.env` secrets, or API keys are in the project (`.gitignore` already excludes `node_modules` and `dist`).
3. Verify every external URL, image path, and PDF link works locally using `npm run preview`.

### Pushing to GitHub
```bash
git status
git add .
git commit -m "Update portfolio"
git push
```

### Free Hosting Settings (Vercel / Netlify / Cloudflare Pages)
This is a static Vite single-page app (`dist/`), so no backend server is required:
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node.js Version**: LTS (e.g., 20.x / 22.x / 24.x)

*(Perform Git pushes and deployment only when you are ready and approve those steps.)*
