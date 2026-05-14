import { Facebook, MapPin } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';

interface HeaderProps {
  facebookHref: string;
}

const navigationItems = [
  { label: 'BBQ', href: '#bbq' },
  { label: 'Napoje', href: '#napoje' },
  { label: 'Pho', href: '#pho' },
  { label: 'Kawa i herbata', href: '#kawa-herbata' },
  { label: 'Kontakt', href: '#kontakt' },
];

export function Header({ facebookHref }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <BrandMark compact />
        <nav className="hidden items-center gap-6 text-sm font-medium text-ink lg:flex">
          {navigationItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-accent">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#kontakt"
            className="hidden items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-2 text-sm font-medium text-muted transition hover:bg-white md:inline-flex"
          >
            <MapPin className="h-4 w-4 text-accent" />
            Legionów 11
          </a>
          <a
            href={facebookHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <Facebook className="h-4 w-4" />
            Facebook
          </a>
        </div>
      </div>
    </header>
  );
}