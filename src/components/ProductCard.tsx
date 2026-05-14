import type { ReactNode } from 'react';

export interface ProductCardProps {
  title: string;
  description: string;
  image: string;
  alt: string;
  tag?: string;
}

export function ProductCard({ title, description, image, alt, tag }: ProductCardProps): ReactNode {
  return (
    <article className="group h-full rounded-[1.5rem] border border-white/70 bg-card/85 p-3 shadow-soft transition-transform duration-300 hover:-translate-y-1">
      <div className="overflow-hidden rounded-[1.1rem] bg-stone-200">
        <img
          src={image}
          alt={alt}
          className="h-[250px] w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
      <div className="px-1 pb-1 pt-4">
        {tag ? <p className="text-[0.7rem] uppercase tracking-[0.35em] text-accent">{tag}</p> : null}
        <h3 className="mt-2 font-display text-[1.45rem] leading-tight text-ink">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
      </div>
    </article>
  );
}