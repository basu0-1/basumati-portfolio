import { Compass, Music, Palette } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { personalInfo } from '../data';

function getInterestIcon(interest: string) {
  const normalized = interest.toLowerCase();
  if (normalized.includes('sing')) {
    return Music;
  }
  if (normalized.includes('paint')) {
    return Palette;
  }
  return Compass;
}

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="about-heading"
          eyebrow="About Me"
          title="Background & Focus"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="portfolio-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-text-muted">
              {personalInfo.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="portfolio-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="text-base font-bold text-text">Core Areas of Interest</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {personalInfo.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-xl bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {personalInfo.interests.length > 0 ? (
              <div className="mt-8 border-t border-border pt-6">
                <h3 className="text-base font-bold text-text">Personal Interests</h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  {personalInfo.interests.map((interest) => {
                    const Icon = getInterestIcon(interest);
                    return (
                      <div
                        key={interest}
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-sm font-medium text-text"
                      >
                        <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                        <span>{interest}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
