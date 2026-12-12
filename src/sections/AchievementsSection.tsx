import { Award, Trophy } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { achievementsList, hasValue } from '../data';
import type { AchievementCategory } from '../types/portfolio';

function getAchievementIcon(category: AchievementCategory) {
  return category === 'scholarship' ? Award : Trophy;
}

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-t border-border py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="achievements-heading"
          eyebrow="Achievements & Hackathons"
          title="Honors & Competitions"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {achievementsList.map((item) => {
            const Icon = getAchievementIcon(item.category);
            const metaParts = [item.role, item.organization, item.year].filter(hasValue);

            return (
              <article
                key={item.id}
                className="portfolio-card flex items-start gap-4 rounded-2xl p-6 transition-colors hover:border-primary/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="text-base font-bold text-text sm:text-lg">{item.title}</h3>
                  {metaParts.length > 0 ? (
                    <p className="mt-1 text-sm text-text-muted">{metaParts.join(' · ')}</p>
                  ) : null}
                  {hasValue(item.description) ? (
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
