interface SectionHeaderProps {
  overline: string;
  title: string;
  accent: string;
  description: string;
  className?: string;
}

export function SectionHeader({ overline, title, accent, description, className = '' }: SectionHeaderProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="text-xs uppercase tracking-[0.55em] text-accent">{overline}</p>
      <h2 className="mt-3 font-display text-4xl leading-[0.95] text-ink md:text-6xl">
        {title} <span className="italic text-accent">{accent}</span>
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">{description}</p>
    </div>
  );
}