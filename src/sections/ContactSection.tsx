import { ArrowUpRight, Mail } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { personalInfo } from '../data';

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border bg-surface/35 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="contact-heading"
          eyebrow="Contact"
          title="Get in Touch"
          subtitle="Open to Data Science, Machine Learning, and AI internship or entry-level opportunities."
        />

        <div className="grid gap-5 md:grid-cols-3">
          <a
            href={`mailto:${personalInfo.email}`}
            className="portfolio-card group flex items-center justify-between gap-4 rounded-2xl p-6 transition-colors hover:border-primary"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Email
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-text">
                  {personalInfo.email}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-card group flex items-center justify-between gap-4 rounded-2xl p-6 transition-colors hover:border-primary"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-elevated text-text">
                <GitHubIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                  GitHub
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-text">
                  {personalInfo.github.replace(/^https?:\/\//, '')}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-card group flex items-center justify-between gap-4 rounded-2xl p-6 transition-colors hover:border-accent"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <LinkedInIcon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                  LinkedIn
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-text">
                  {personalInfo.name}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
