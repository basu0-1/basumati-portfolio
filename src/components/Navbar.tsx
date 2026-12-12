import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { hasValue, personalInfo } from '../data';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
] as const;

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const resumeAvailable = hasValue(personalInfo.resumeFile);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          onClick={closeMenu}
          className="inline-flex items-center gap-2.5 rounded-lg text-sm font-semibold tracking-tight text-text transition-colors hover:text-primary"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft font-mono text-xs font-bold text-primary ring-1 ring-primary/30">
            {getInitials(personalInfo.name)}
          </span>
          <span className="hidden sm:inline">{personalInfo.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:bg-surface-elevated hover:text-text"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {resumeAvailable ? (
            <a
              href={personalInfo.resumeFile}
              download={personalInfo.resumeDownloadName}
              className="hidden items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          ) : null}

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text transition-colors hover:border-primary hover:text-primary lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-surface px-4 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-text-muted transition-colors hover:bg-surface-elevated hover:text-text"
              >
                {item.label}
              </a>
            ))}
            {resumeAvailable ? (
              <a
                href={personalInfo.resumeFile}
                download={personalInfo.resumeDownloadName}
                onClick={closeMenu}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : null}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
