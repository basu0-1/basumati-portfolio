import { useState } from 'react';
import { Briefcase, Users, Wrench } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { skillCategories } from '../data';
import type { SkillCategoryName } from '../types/portfolio';

type SkillFilterOption = 'All' | SkillCategoryName;

const FILTER_OPTIONS: SkillFilterOption[] = [
  'All',
  'Industry Knowledge',
  'Tools & Technologies',
  'Interpersonal Skills',
];

function getCategoryIcon(id: string) {
  switch (id) {
    case 'industry-knowledge':
      return Briefcase;
    case 'tools-technologies':
      return Wrench;
    case 'interpersonal-skills':
      return Users;
    default:
      return Wrench;
  }
}

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilterOption>('All');

  const totalSkillsCount = skillCategories.reduce(
    (sum, group) => sum + group.skills.length,
    0
  );

  const visibleCategories =
    activeFilter === 'All'
      ? skillCategories
      : skillCategories.filter((group) => group.category === activeFilter);

  const getOptionCount = (option: SkillFilterOption) => {
    if (option === 'All') {
      return totalSkillsCount;
    }
    return (
      skillCategories.find((group) => group.category === option)?.skills.length ?? 0
    );
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="skills-heading"
          eyebrow="Skills"
          title="Capabilities & Tools"
          subtitle="Organized across domain expertise, technical tools, and interpersonal strengths."
        />

        <div
          role="group"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option;
            const count = getOptionCount(option);
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(option)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? 'border-primary bg-primary text-white'
                    : 'border-border bg-surface text-text-muted hover:border-primary/50 hover:text-text'
                }`}
              >
                <span>{option}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-surface-elevated text-text-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1'
              : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {visibleCategories.map((group) => {
            const Icon = getCategoryIcon(group.id);
            const spanFull =
              visibleCategories.length === 3 && group.id === 'interpersonal-skills';

            return (
              <div
                key={group.id}
                className={`portfolio-card rounded-2xl p-6 transition-colors hover:border-primary/40 ${
                  spanFull ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-text sm:text-lg">
                      {group.category}
                    </h3>
                  </div>

                  <span className="rounded-lg border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs text-text-muted">
                    {group.skills.length}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-text"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
