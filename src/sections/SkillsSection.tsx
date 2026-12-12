import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { skillCategories } from '../data';

function getCategoryIcon(id: string) {
  switch (id) {
    case 'programming':
      return Code2;
    case 'data-science':
      return BarChart3;
    case 'machine-learning':
      return BrainCircuit;
    case 'ai-development':
      return Sparkles;
    case 'databases':
      return Database;
    default:
      return Wrench;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="skills-heading"
          eyebrow="Technical Skills"
          title="Tools & Capabilities"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group) => {
            const Icon = getCategoryIcon(group.id);
            return (
              <div
                key={group.id}
                className="portfolio-card rounded-2xl p-6 transition-colors hover:border-primary/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-text">{group.category}</h3>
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
