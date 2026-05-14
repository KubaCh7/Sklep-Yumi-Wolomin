import { Facebook, MapPinned, Star } from 'lucide-react';

interface SocialLinksProps {
  facebookHref: string;
  mapHref: string;
}

export function SocialLinks({ facebookHref, mapHref }: SocialLinksProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={facebookHref}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-accent bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <Facebook className="h-4 w-4" />
        Facebook
      </a>
      <a
        href={mapHref}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-white"
      >
        <MapPinned className="h-4 w-4 text-accent" />
        Dojazd
      </a>
      <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-5 py-3 text-sm font-semibold text-ink">
        <Star className="h-4 w-4 fill-accent text-accent" />
        5,0 · 8 opinii
      </div>
    </div>
  );
}