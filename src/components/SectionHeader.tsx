interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  headingId: string;
}

export function SectionHeader({ eyebrow, title, subtitle, headingId }: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="text-2xl font-bold tracking-tight text-text sm:text-3xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-base leading-relaxed text-text-muted">{subtitle}</p>
      ) : null}
      <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-primary to-accent" />
    </div>
  );
}
