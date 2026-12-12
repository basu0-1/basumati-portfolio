import { ArrowRight, Download, Mail, MapPin, Sparkles } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { educationList, experienceList, hasValue, personalInfo, skillCategories } from '../data';

export function HeroSection() {
  const primaryEducation = educationList[0];
  const latestExperience = experienceList[0];
  const resumeAvailable = hasValue(personalInfo.resumeFile);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="hero-glow relative border-b border-border"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-text-muted">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{personalInfo.location}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-6 text-4xl font-extrabold tracking-tight text-text sm:text-5xl lg:text-6xl"
          >
            {personalInfo.name}
          </h1>

          <p className="mt-4 text-lg font-medium text-primary sm:text-xl">
            {personalInfo.headline}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted">
            {personalInfo.about[1] ?? personalInfo.about[0]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-primary hover:text-primary"
            >
              <span>Contact Me</span>
            </a>

            {resumeAvailable ? (
              <a
                href={personalInfo.resumeFile}
                download={personalInfo.resumeDownloadName}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : null}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-text-muted">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 rounded-lg transition-colors hover:text-text"
            >
              <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{personalInfo.email}</span>
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg transition-colors hover:text-text"
            >
              <GitHubIcon className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg transition-colors hover:text-text"
            >
              <LinkedInIcon className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="portfolio-card rounded-2xl p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Profile Snapshot
                </span>
              </div>
              {primaryEducation ? (
                <span className="rounded-full bg-primary-soft px-2.5 py-1 font-mono text-xs font-semibold text-primary">
                  {primaryEducation.currentYear}
                </span>
              ) : null}
            </div>

            <dl className="mt-5 space-y-4 text-sm">
              {primaryEducation ? (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-text-muted">Program</dt>
                    <dd className="text-right font-semibold text-text">
                      {primaryEducation.degree} — {primaryEducation.field}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-text-muted">University</dt>
                    <dd className="text-right font-medium text-text">
                      {primaryEducation.institution}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-text-muted">CGPA</dt>
                    <dd className="rounded-lg bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-bold text-accent">
                      {primaryEducation.cgpa}
                    </dd>
                  </div>
                </>
              ) : null}

              {latestExperience ? (
                <div className="flex items-start justify-between gap-4 border-t border-border pt-4">
                  <dt className="text-text-muted">Experience</dt>
                  <dd className="text-right font-medium text-text">
                    {latestExperience.role}, {latestExperience.organization} ({latestExperience.period})
                  </dd>
                </div>
              ) : null}

              <div className="flex items-start justify-between gap-4 border-t border-border pt-4">
                <dt className="text-text-muted">Skill Domains</dt>
                <dd className="text-right font-mono text-xs font-semibold text-text">
                  {skillCategories.length} Core Areas
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
