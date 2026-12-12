# CHANGELOG — Basumati Pradhan Portfolio

All approved filesystem and configuration changes are recorded here chronologically.

---

## [Git & GitHub] — 2026-12-13 (Repository Initialization & Push)

### Modified
- `.gitignore` — Added `.env` and `.env.*` (`!.env.example`) exclusion rules alongside `node_modules`, `dist`, and `*.local`.
- `PROJECT_STATUS.md`, `DECISIONS.md`, `CHANGELOG.md` — Recorded verified Git initialization, commit, and GitHub push.

### Git Operations Executed
- `git init -b main`
- `git remote add origin https://github.com/basu0-1/basumati-portfolio.git`
- `git add .` (58 files staged; `node_modules/`, `dist/`, and secrets excluded)
- `git commit -m "feat: complete Basumati Pradhan portfolio website"` → commit `dfc82dcd9f7caf011805d1737fe44cadfb3d783c`
- `git push -u origin main` → pushed `main -> main` cleanly

### Verified
- `git ls-remote origin` confirmed `refs/heads/main` is at `dfc82dcd9f7caf011805d1737fe44cadfb3d783c`.

---

## [Phase 4.2] — 2026-12-13 (Approved Phase 4: Resume & Project Integration)

### Added
- `public/resume/Basumati-Pradhan-Resume.pdf` — Integrated uploaded resume PDF (`151,883` bytes).

### Modified
- `src/data/personal.ts` — Updated `resumeFile` (`/resume/Basumati-Pradhan-Resume.pdf`) and `resumeDownloadName` (`Basumati-Pradhan-Resume.pdf`).
- `src/data/projects.ts` — Updated `EduShield AI`, `ModelMatch AI`, and `Sentiment Analysis` with verified descriptions, features, technologies, and embedded GitHub URLs from the uploaded resume PDF (`https://github.com/basu0-1/EduShield_AI`, `https://github.com/basu0-1/ModelMatch-AI`, `https://github.com/basu0-1/sentiment-analysis`).
- `PROJECT_STATUS.md`, `DECISIONS.md`, `CHANGELOG.md` — Recorded Phase 4 completion and verification results.

### Verified
- `npm run lint` (`oxlint`) — 0 warnings, 0 errors across 30 files.
- `npm run build` (`tsc -b && vite build`) — Exit code `0`, built `dist/` in `627ms` (`dist/resume/Basumati-Pradhan-Resume.pdf` present).
- Headless Chrome verification on `http://localhost:5173` — `/resume/Basumati-Pradhan-Resume.pdf` returned HTTP `200` (`application/pdf`), Navbar & Hero Resume CTAs rendered cleanly, all 3 ProjectCards rendered features/technologies/GitHub links with 0 broken images, `overflowX: false`, `consoleErrorCount: 0`.

---

## [Phase 4] — 2026-12-13 (Approved Phase 4: User Assets & Content Integration — Certificates)

### Added
- `public/certificates/ibm-python-101-for-data-science.pdf` — Uploaded IBM Cognitive Class PY0101EN certificate.
- `public/certificates/ibm-introduction-to-machine-learning.pdf` — Uploaded IBM Skills Network Cognitive Class ML0104EN certificate.
- `public/certificates/cisco-data-analytics-essentials.pdf` — Uploaded Cisco Networking Academy Data Analytics Essentials certificate.

### Modified
- `src/data/certifications.ts` — Updated with exact verified certificate titles, issuers, issue dates (`June 27, 2026`, `May 9, 2026`, `July 7, 2026`), Cognitive Class verification URLs, and `/certificates/*.pdf` file paths.
- `src/components/ProjectCard.tsx` — Made subtitle/description deduplication case-insensitive.
- `PROJECT_STATUS.md`, `DECISIONS.md`, `CHANGELOG.md` — Recorded integrated certificate assets and remaining missing assets (resume PDF, project screenshots, GitHub/demo links, and resume-derived project descriptions).

### Verified
- `npm run lint` (`oxlint`) — 0 warnings, 0 errors across 30 files.
- `npm run build` (`tsc -b && vite build`) — Exit code `0`, built `dist/` in `557ms` (all 3 PDFs present in `dist/certificates/`).
- Headless Chrome verification on `http://localhost:5173` — All 3 `/certificates/*.pdf` files returned HTTP `200` (`application/pdf`), `CertificateModal` opened PDF preview in `<iframe>` and closed via `Escape`, and missing resume/project links remained omitted.

---

## [Phase 5] — 2026-12-12 (Approved Phase 5: Documentation & Final Verification)

### Added
- `DOCUMENTATION.md` — Complete beginner-friendly guide covering tech stack, folder structure, setup, running/building, updating all centralized data files, adding screenshots/certificates/resume, theme customization, troubleshooting, and GitHub/deployment prep.

### Modified
- `README.md` — Replaced default Vite template README with project overview, stack, features, setup commands, folder overview, customization quick reference, and deployment/future notes.
- `PROJECT_STATUS.md`, `DECISIONS.md`, `CHANGELOG.md` — Recorded Phase 5 completion, verification results, and Phase 4 readiness.

### Verified
- `npm run lint` (`oxlint`) — 0 warnings, 0 errors across 30 files.
- `npm run build` (`tsc -b && vite build`) — Exit code `0`, built `dist/` in `633ms`.

---

## [Phase 3] — 2026-12-12 (Approved Phase 3: UI Components & Sections)

### Added
- `src/components/ThemeToggle.tsx` — Accessible Dark/Light theme toggle button.
- `src/components/SectionHeader.tsx` — Reusable section heading with eyebrow label and gradient accent bar.
- `src/components/Navbar.tsx` — Sticky responsive header with mobile drawer, Escape key handling, conditional Resume CTA, and theme toggle.
- `src/components/SocialIcons.tsx` — `GitHubIcon` and `LinkedInIcon` SVG components.
- `src/components/ProjectCard.tsx` — Reusable project card gracefully omitting missing screenshots, features, technologies, and links.
- `src/components/CertificateModal.tsx` — Accessible dialog modal supporting PDF and image previews, Escape key, backdrop click, and focus restoration.
- `src/components/Footer.tsx` — Footer with Email, GitHub, LinkedIn, and back-to-top anchor.
- `src/sections/HeroSection.tsx` — Hero banner and Profile Snapshot card driven by centralized data.
- `src/sections/AboutSection.tsx` — Background narrative, core focus areas, and personal interests.
- `src/sections/EducationSection.tsx` — Academic card reading `educationList`.
- `src/sections/SkillsSection.tsx` — Responsive 6-category skill grid.
- `src/sections/ExperienceSection.tsx` — Internship card reading `experienceList`.
- `src/sections/ProjectsSection.tsx` — Project card grid reading `projectsList`.
- `src/sections/CertificationsSection.tsx` — Certification gallery with modal preview integration.
- `src/sections/AchievementsSection.tsx` — Honors and hackathons grid.
- `src/sections/ContactSection.tsx` — Email, GitHub, and LinkedIn contact cards (no phone/contact form).

### Modified
- `src/App.tsx` — Wired skip-to-content link, `<Navbar />`, all 9 sections inside `<main>`, and `<Footer />`.
- `src/styles/theme.css` — Added `:focus-visible` outline, `section[id]` scroll margin, `.portfolio-card`, and `.hero-glow`.
- `src/types/portfolio.ts` & `src/data/personal.ts` — Moved `focusAreas` into centralized `personalInfo`.
- `PROJECT_STATUS.md`, `DECISIONS.md`, `CHANGELOG.md` — Recorded Phase 3 completion and verification.

### Verified
- `npm run lint` (`oxlint`) — 0 warnings, 0 errors across 30 files.
- `npm run build` (`tsc -b && vite build`) — Exit code `0`, built `dist/` in `586ms`.
- Headless Chrome inspection (`1440x900` desktop & `390x844` mobile) on `http://localhost:5173`: 0 console errors, 0 horizontal overflow, verified Dark/Light toggle, `localStorage` persistence, and mobile navigation open/close.

---

## [Phase 2] — 2026-12-12 (Approved Phase 2: Data Layer & Theme System)

### Added
- `src/types/portfolio.ts` — Shared TypeScript interfaces for personal info, education, skills, experience, projects, certifications, achievements, and theme mode.
- `src/styles/theme.css` — Centralized CSS custom properties for Dark and Light themes.
- `src/context/themeContext.ts` — `ThemeContext`, `resolveInitialTheme`, `applyThemeToDocument`, and `useTheme` hook.
- `src/context/ThemeProvider.tsx` — React theme provider with `localStorage` persistence and system preference sync.
- `src/data/personal.ts` — Centralized personal details, bio, interests, and social links.
- `src/data/education.ts` — B.Tech AI & Data Science education entry.
- `src/data/skills.ts` — Six categorized technical skill groups.
- `src/data/experience.ts` — NIT Jamshedpur Project Intern entry.
- `src/data/projects.ts` — `EduShield AI`, `ModelMatch AI`, and `Sentiment Analysis` entries with empty optional fields pending user assets/links.
- `src/data/certifications.ts` — IBM and Cisco certification entries pending user dates, credential IDs, links, and files.
- `src/data/achievements.ts` — Tata Cummins Scholar and hackathon entries.
- `src/data/index.ts` — Barrel exports and `hasValue` guard helper.

### Modified
- `index.html` — Updated page title to `Basumati Pradhan — Portfolio` and added synchronous inline anti-FOUC theme script.
- `src/index.css` — Connected `./styles/theme.css` and Tailwind v4 `@theme inline` design tokens.
- `src/main.tsx` — Wrapped `<App />` with `<ThemeProvider>`.
- `PROJECT_STATUS.md`, `DECISIONS.md`, `CHANGELOG.md` — Updated continuity documentation.

### Verified
- `npm run lint` (`oxlint`) — 0 warnings, 0 errors across 14 files.
- `npm run build` (`tsc -b && vite build`) — Exit code `0`, built `dist/` in `170ms`.

---

## [Phase 1.3] — 2026-12-12 (Approved Phase 1: Setup)

### Installed Packages
- `lucide-react@1.91.0` (runtime)
- `tailwindcss@4.3.5` (dev)
- `@tailwindcss/vite@4.3.5` (dev)
- Base `package.json` dependencies (`react@19.3.1`, `react-dom@19.3.1`, `vite@8.4.2`, `typescript@7.0.2`, `@vitejs/plugin-react@6.3.1`, `oxlint@1.97.0`, `@types/node@26.6.12`, `@types/react@19.3.3`, `@types/react-dom@19.3.0`)

### Added
- `package-lock.json`
- `public/images/.gitkeep`
- `public/certificates/.gitkeep`
- `public/resume/.gitkeep`
- Empty directories: `src/components/`, `src/sections/`, `src/data/`, `src/styles/`, `src/types/`

### Modified
- `package.json` — Added `lucide-react`, `tailwindcss`, `@tailwindcss/vite`.
- `vite.config.ts` — Registered `tailwindcss()` from `@tailwindcss/vite`.
- `src/index.css` — Added `@import "tailwindcss";` at the top of the stylesheet.
- `PROJECT_STATUS.md` — Recorded Phase 1 completion and Phase 2 readiness.
- `DECISIONS.md` — Recorded Tailwind CSS v4 setup and Phase-Based Approval Workflow.
- `CHANGELOG.md` — Logged Phase 1.3 changes.

### Verified
- `npm run build` (`tsc -b && vite build`) — Passed with exit code `0` (`dist/` generated in `148ms`).

---

## [Phase 1.2] — 2026-12-12 (Approved Continuity Files)

### Added
- `PROJECT_STATUS.md` — Initial project status, completed work, pending tasks, blockers, and next proposed action.
- `DECISIONS.md` — Approved stack, theme/design decisions, centralized data architecture, and strict permission/content rules.
- `CHANGELOG.md` — Initial changelog recording Phase 1 scaffold and continuity files.

### Modified / Deleted
- None.

---

## [Phase 1.1] — 2026-12-12 (Approved Project Scaffolding)

### Executed
- `npm create --yes vite@latest basumati-portfolio -- --template react-ts --no-interactive` (`create-vite v9.4.0`).

### Added (Initial Vite `react-ts` Scaffold)
- `.gitignore`
- `.oxlintrc.json`
- `index.html`
- `package.json`
- `README.md`
- `tsconfig.app.json`
- `tsconfig.json`
- `tsconfig.node.json`
- `vite.config.ts`
- `public/favicon.svg`
- `public/icons.svg`
- `src/App.css`
- `src/App.tsx`
- `src/index.css`
- `src/main.tsx`
- `src/assets/hero.png`
- `src/assets/react.svg`
- `src/assets/vite.svg`

### Notes
- No dependencies were installed (`npm install` was not executed).

---

## [Phase 0] — 2026-12-12 (Approved Read-Only Environment Check)

### Checked
- Node.js `v24.18.0`
- npm `11.16.0`
- Git `git version 2.54.0.windows.1`

### Added / Modified / Deleted
- None.
