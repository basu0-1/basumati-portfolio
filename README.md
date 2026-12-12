# Basumati Pradhan — Personal Portfolio

A responsive, theme-aware personal portfolio website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS** to showcase academic background, technical skills, internship experience, AI/ML & Data Science projects, certifications, and achievements.

For detailed step-by-step editing instructions, see [DOCUMENTATION.md](./DOCUMENTATION.md).

---

## Technology Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with CSS custom properties
- **Icons**: Lucide React + custom SVG social icons (`src/components/SocialIcons.tsx`)
- **Linting**: Oxlint

---

## Key Features

- **Dark & Light Themes**: System-preference detection on first visit (defaulting to Dark), `localStorage` persistence, and an inline pre-paint script in `index.html` to prevent theme flicker.
- **Centralized Data Layer**: All profile, education, skills, experience, project, certification, and achievement content lives in typed files under `src/data/` (`src/types/portfolio.ts`).
- **Certification Gallery & Modal**: Supports embedded PDF previews and image previews with keyboard (`Escape`) support, focus restoration, and optional credential verification links.
- **Graceful Empty States**: Unpopulated links, screenshots, certificate files, and resume downloads are cleanly omitted until assets are added.
- **Responsive & Accessible**: Sticky desktop navigation, accessible mobile menu drawer, skip-to-content link, and visible keyboard focus states.

---

## Quick Setup

### Prerequisites
- Node.js (LTS) and npm
- Git

### Run Locally

```bash
npm install
npm run dev
```

### Lint, Build & Preview

```bash
npm run lint
npm run build
npm run preview
```

---

## Folder Structure Overview

```text
basumati-portfolio/
├── public/                 # Static assets (images/, certificates/, resume/)
├── src/
│   ├── components/         # Reusable UI components (Navbar, ProjectCard, CertificateModal, etc.)
│   ├── context/            # ThemeProvider and theme context helpers
│   ├── data/               # Centralized TypeScript content files
│   ├── sections/           # Page sections (Hero through Contact)
│   ├── styles/             # Central Dark/Light CSS variables (theme.css)
│   ├── types/              # Shared TypeScript interfaces (portfolio.ts)
│   ├── App.tsx             # Page layout and section ordering
│   ├── index.css           # Tailwind CSS entry & @theme token bindings
│   └── main.tsx            # Application root
├── DOCUMENTATION.md        # Complete beginner-friendly maintenance guide
├── PROJECT_STATUS.md       # Phase progress tracker
├── DECISIONS.md            # Architectural & design decisions
└── CHANGELOG.md            # File-level change log
```

---

## Customization Quick Reference

- **Profile, Bio, Contact & Resume Path**: `src/data/personal.ts` (place PDF in `public/resume/`)
- **Education / Skills / Experience**: `src/data/education.ts`, `src/data/skills.ts`, `src/data/experience.ts`
- **Projects & Screenshots**: `src/data/projects.ts` (place screenshots in `public/images/`)
- **Certifications & Previews**: `src/data/certifications.ts` (place PDFs/images in `public/certificates/`)
- **Achievements**: `src/data/achievements.ts`
- **Theme Colors**: `src/styles/theme.css`

Refer to [DOCUMENTATION.md](./DOCUMENTATION.md) for field-by-field examples and troubleshooting.

---

## Deployment Preparation

This project builds into a static `dist/` directory compatible with Vercel, Netlify, or GitHub Pages:

- **Build Command**: `npm run build`
- **Output Directory**: `dist`

---

## Planned Future Improvements

- Add resume PDF (`Basumati Pradhan_Resume(1).pdf`) to `public/resume/` and wire `resumeFile` in `src/data/personal.ts`.
- Add project descriptions, tech stacks, screenshots, GitHub repository links, and live demo URLs for `EduShield AI`, `ModelMatch AI`, and `Sentiment Analysis`.
- Upload certificate PDFs/images and add issue dates, credential IDs, and verification links.
- Configure Git repository remote and deploy to Vercel once assets are finalized.
