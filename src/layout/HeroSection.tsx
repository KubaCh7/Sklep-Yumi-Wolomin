import { ArrowRight, Clock3, Star } from 'lucide-react';
import { SocialLinks } from '../components/SocialLinks';

interface HeroSectionProps {
  heroImage: string;
  facebookHref: string;
  mapHref: string;
}

export function HeroSection({ heroImage, facebookHref, mapHref }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-line/80 bg-paper py-14 sm:py-20 lg:py-24">
      <div className="absolute inset-0 bg-texture opacity-70" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-2 text-sm text-muted shadow-sm">
            <Star className="h-4 w-4 fill-accent text-accent" />
            5,0 · 8 opinii w Google
          </div>
          <h1 className="mt-8 max-w-xl font-display text-5xl leading-[0.95] text-ink sm:text-7xl">
            Smaki Azji
            <span className="block italic text-accent">w sercu Wołomina.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Nowy sklep z japońskimi, koreańskimi, tajskimi i wietnamskimi produktami - ramen,
            kimchi, sosy BBQ, bubble tea, słodycze i rzeczy, których nie znajdziesz w zwykłym
            supermarkecie.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#bbq"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Sezon grillowy 2026
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#kontakt"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-6 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-white"
            >
              Jak dojechać
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-muted">
            <a href="#kontakt" className="inline-flex items-center gap-2 rounded-full border border-line bg-white/60 px-4 py-2 hover:underline">
              <Clock3 className="h-4 w-4 text-accent" />
              Pon-Sob · zapraszamy w godzinach pracy sklepu
            </a>
          </div>
          <div className="mt-10">
            <SocialLinks facebookHref={facebookHref} mapHref={mapHref} />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:pl-8">
          <div className="absolute -left-6 top-8 h-32 w-32 rounded-full bg-accentSoft blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-3 shadow-soft">
            <img
              src={heroImage}
              alt="Wejście do sklepu Yumi z balonową dekoracją"
              className="h-[520px] w-full rounded-[1.4rem] object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}