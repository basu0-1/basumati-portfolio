import { ArrowUp, Mail } from 'lucide-react';
import { personalInfo } from '../data';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-text-muted sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-semibold text-text">{personalInfo.name}</p>
          <p className="mt-0.5 text-xs">{personalInfo.location}</p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Send email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-text-muted transition-colors hover:border-primary hover:text-primary"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-text-muted transition-colors hover:border-primary hover:text-primary"
          >
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-text-muted transition-colors hover:border-primary hover:text-primary"
          >
            <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
