import { Briefcase, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { experienceList, hasValue } from '../data';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border bg-surface/35 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="experience-heading"
          eyebrow="Experience"
          title="Internship & Applied Work"
        />

        <div className="space-y-6">
          {experienceList.map((item) => (
            <article
              key={item.id}
              className="portfolio-card rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent ring-1 ring-accent/25">
                    <Briefcase className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-text sm:text-xl">{item.role}</h3>
                    <p className="mt-1 text-base font-medium text-primary">
                      {item.organization}
                      {hasValue(item.location) ? ` · ${item.location}` : ''}
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit rounded-xl border border-border bg-surface-elevated px-3.5 py-1.5 font-mono text-xs font-semibold text-text">
                  {item.period}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-text-muted sm:text-base">
                {item.summary}
              </p>

              {item.responsibilities.length > 0 ? (
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {item.responsibilities.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-border bg-surface-elevated/70 px-3.5 py-2.5 text-sm text-text"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
