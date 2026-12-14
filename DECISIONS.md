# ARCHITECTURAL & DESIGN DECISIONS — Basumati Pradhan Portfolio

**Last Updated**: 2026-12-14

---

## 1. Approved Technology Stack

- **Framework**: React + TypeScript
- **Build Tool**: Vite (`react-ts` template)
- **Styling**: Tailwind CSS (`tailwindcss@4.3.5` + `@tailwindcss/vite@4.3.5`) with centralized CSS custom properties
- **Icons**: Lucide Icons (`lucide-react@1.91.0`) for UI icons, plus `src/components/SocialIcons.tsx` (`GitHubIcon`, `LinkedInIcon`) because `lucide-react` v1.x removed brand icons.
- **Hosting / VCS Targets**: Git (`main` branch), GitHub (`https://github.com/basu0-1/basumati-portfolio.git`), Vercel (deployment only after explicit approval). `.gitignore` excludes `node_modules`, `dist`, `.env`, and `.env.*` (`!.env.example`).

## 2. Design & UX Decisions

- **Themes**: Support both **Dark** and **Light** themes with an accessible theme toggle.
  - Storage key: `basumati-portfolio-theme` in `localStorage`.
  - First-visit behavior: respects `prefers-color-scheme: light` if matched, otherwise defaults to `dark`.
  - Anti-FOUC protection: synchronous inline `<script>` in `index.html` applies `data-theme` and `colorScheme` on `<html>` before first paint.
  - Approved Dark theme palette variables from blueprint:
    - `--background: #080b16`
    - `--surface: #111827`
    - `--primary: #8b5cf6`
    - `--accent: #38bdf8`
    - `--text: #f8fafc`
  - Complementary high-contrast Light theme variables (`#f8fafc` background, `#ffffff` surface, `#7c3aed` primary, `#0284c7` accent, `#0f172a` text) mapped to Tailwind v4 `@theme inline` tokens in `src/index.css`.
- **Responsive Design**: Desktop and mobile layouts with sticky navigation and mobile menu support.
- **Certification Gallery**: Dedicated filterable section (`All Certifications`, `AI & Data Science`, `Cloud & Core CS`, `Hackathons & Events`, `Business & Ethics`) supporting certificate images, PDF previews, issuing organizations, issue dates, credential IDs (omitted when absent), `Active` / `Expired` status badges, and verification links.
- **Skills Section**: Centralized in `src/data/skills.ts` and organized into `Industry Knowledge`, `Tools & Technologies`, and `Interpersonal Skills` with `All` and category filter tabs (`75` unique deduplicated skills, no endorsement counts).
- **Projects Section**: Centralized in `src/data/projects.ts` (`6` projects) with optional `duration`, `association`, `contributors`, and `description`, gracefully hiding missing screenshots, repository links, and demo links.
- **Contact Section**: Display email (`basumatipradhan06@gmail.com`) and social links (GitHub, LinkedIn) initially—no contact form in the initial build.

## 3. Data & Code Architecture Decisions

- **Centralized Data Layer**: All portfolio content will live in typed TypeScript files under `src/data/` (`personal.ts`, `education.ts`, `skills.ts`, `experience.ts`, `projects.ts`, `certifications.ts`, `achievements.ts`) with shared TypeScript interfaces in `src/types/`.
- **Single Source of Truth**: No hardcoded duplicate personal/content data across components.
- **Easy Asset Updates**: Resume PDF stored in `public/resume/`, project screenshots in `public/images/`, and certificate files in `public/certificates/`.
- **Conditional UI Rendering**: Optional links or fields (e.g., empty demo URLs, missing credential IDs/verification URLs) will be omitted cleanly in UI rather than displaying broken links or placeholders.

## 4. Content Integrity & Process Rules

- **No Fabrication**: Never invent missing URLs, certificate details, project metrics, dates, credentials, or achievements.
- **Resume Source**: Uploaded resume PDF stored as `public/resume/Basumati-Pradhan-Resume.pdf` (clean URL-safe filename) and wired in `src/data/personal.ts`.
- **Phase-Based Approval Workflow**:
  - Obtain explicit approval for the complete scope of each major phase before starting.
  - Within an approved phase, execute only operations explicitly covered by that phase.
  - Never perform future-phase work, delete existing project files, overwrite important user data, commit/push/deploy, or make unapproved architectural changes without separate permission.
- **Continuity Tracking**: Maintain `PROJECT_STATUS.md`, `DECISIONS.md`, `CHANGELOG.md`, and `DOCUMENTATION.md` across phases.
- **Documentation Separation**: `README.md` provides a concise developer/GitHub overview and quick-reference, while `DOCUMENTATION.md` serves as the complete beginner-friendly maintenance manual without duplicating step-by-step walkthroughs.
