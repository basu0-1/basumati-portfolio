import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { projectsList } from '../data';

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="projects-heading"
          eyebrow="Projects"
          title="Selected Work"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsList.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
