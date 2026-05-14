import type { ProductCardProps } from '../components/ProductCard';
import { ProductCard } from '../components/ProductCard';
import { SectionHeader } from '../components/SectionHeader';

interface SectionGridProps {
  id: string;
  overline: string;
  title: string;
  accent: string;
  description: string;
  items: ProductCardProps[];
  columnsClassName?: string;
}

export function SectionGrid({
  id,
  overline,
  title,
  accent,
  description,
  items,
  columnsClassName = 'grid gap-4 sm:grid-cols-2 xl:grid-cols-5',
}: SectionGridProps) {
  return (
    <section id={id} className="border-b border-line/80 bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader overline={overline} title={title} accent={accent} description={description} />
        <div className={`mt-10 ${columnsClassName}`}>
          {items.map((item) => (
            <ProductCard
              key={item.title}
              title={item.title}
              description={item.description}
              image={item.image}
              alt={item.alt}
              tag={item.tag}
            />
          ))}
        </div>
      </div>
    </section>
  );
}