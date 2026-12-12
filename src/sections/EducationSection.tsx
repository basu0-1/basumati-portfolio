import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { educationList } from '../data';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-border bg-surface/35 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="education-heading"
          eyebrow="Education"
          title="Academic Foundation"
        />

        <div className="space-y-6">
          {educationList.map((edu) => (
            <article
              key={edu.id}
              className="portfolio-card rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary ring-1 ring-primary/25">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-text sm:text-xl">
                      {edu.degree} in {edu.field}
                    </h3>
                    <p className="mt-1 text-base font-medium text-accent">
                      {edu.institution}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-text-muted sm:text-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        {edu.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        {edu.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                  <span className="rounded-xl border border-border bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-text">
                    {edu.currentYear}
                  </span>
                  <span className="rounded-xl bg-accent-soft px-3 py-1.5 font-mono text-xs font-bold text-accent">
                    CGPA: {edu.cgpa}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
