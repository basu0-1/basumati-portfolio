import { Building2, Calendar, ExternalLink, FolderGit2, Users } from 'lucide-react';
import { hasValue } from '../data';
import type { ProjectItem } from '../types/portfolio';
import { GitHubIcon } from './SocialIcons';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const hasImage = hasValue(project.image);
  const hasDescription = hasValue(project.description);
  const hasDuration = hasValue(project.duration);
  const hasAssociation = hasValue(project.association);
  const hasContributors = (project.contributors?.length ?? 0) > 0;
  const hasGithub = hasValue(project.github);
  const hasDemo = hasValue(project.demo);
  const hasLinks = hasGithub || hasDemo;

  const showSubtitle =
    hasValue(project.subtitle) &&
    (!hasDescription ||
      project.subtitle.trim().replace(/\.+$/, '').toLowerCase() !==
        (project.description ?? '').trim().replace(/\.+$/, '').toLowerCase());

  return (
    <article className="portfolio-card group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1 hover:border-primary/50">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-elevated">
        {hasImage ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="hero-glow flex h-full w-full flex-col items-center justify-center gap-2.5 p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary ring-1 ring-primary/25">
              <FolderGit2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="font-mono text-xs font-medium text-text-muted">
              {project.title}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold tracking-tight text-text">{project.title}</h3>

        {showSubtitle ? (
          <p className="mt-1 text-xs font-medium text-accent">{project.subtitle}</p>
        ) : null}

        {hasDuration || hasAssociation ? (
          <div className="mt-2.5 space-y-1 text-xs text-text-muted">
            {hasDuration ? (
              <p className="inline-flex items-center gap-1.5 font-mono">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                <span>{project.duration}</span>
              </p>
            ) : null}
            {hasAssociation ? (
              <p className="flex items-start gap-1.5">
                <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <span>Associated with {project.association}</span>
              </p>
            ) : null}
          </div>
        ) : null}

        {hasDescription ? (
          <p className="mt-3 text-sm leading-relaxed text-text-muted">{project.description}</p>
        ) : null}

        {project.features.length > 0 ? (
          <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-text-muted">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {hasContributors ? (
          <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-text-muted">
            <Users className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span>
              Contributor{(project.contributors?.length ?? 0) > 1 ? 's' : ''}:{' '}
              <span className="font-medium text-text">
                {project.contributors?.join(', ')}
              </span>
            </span>
          </p>
        ) : null}

        {project.technologies.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs text-text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        ) : null}

        {hasLinks ? (
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
            {hasGithub ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-text transition-colors hover:border-primary hover:text-primary"
              >
                <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Source Code</span>
              </a>
            ) : null}
            {hasDemo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
