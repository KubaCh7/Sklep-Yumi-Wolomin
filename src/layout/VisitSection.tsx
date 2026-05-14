import { Clock3, Facebook, MapPin, Phone, Star } from 'lucide-react';

interface VisitSectionProps {
  mapHref: string;
  facebookHref: string;
}

export function VisitSection({ mapHref, facebookHref }: VisitSectionProps) {
  return (
    <section id="kontakt" className="border-b border-line/80 bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.55em] text-accent">Odwiedź nas</p>
          <h2 className="mt-3 font-display text-5xl leading-[0.95] text-ink sm:text-6xl">
            Wpadnij do <span className="italic text-accent">Yumi.</span>
          </h2>
          <p className="mt-6 text-base leading-8 text-muted sm:text-lg">
            Jesteśmy w samym Wołominie, przy ul. Legionów 11. Przyjdź, powąchaj świeże zioła,
            weź słoik kimchi do domu i porozmawiaj o przepisach.
          </p>

          <div className="mt-8 space-y-6 rounded-[1.75rem] border border-white/80 bg-white/70 p-6 shadow-soft">
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.45em] text-accent">Adres</p>
              <p className="mt-2 text-lg text-ink">ul. Legionów 11, 05-200 Wołomin</p>
            </div>
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.45em] text-accent">Godziny otwarcia</p>
              <div className="mt-2 text-lg text-ink">
                <ul className="space-y-1">
                  <li>poniedziałek 09:00–19:00</li>
                  <li>wtorek 09:00–19:00</li>
                  <li>środa 09:00–19:00</li>
                  <li>czwartek 09:00–19:00</li>
                  <li>piątek 09:00–19:00</li>
                  <li>sobota 09:00–19:00</li>
                  <li>niedziela Zamknięte</li>
                </ul>
              </div>
            </div>
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.45em] text-accent">Facebook</p>
              <a
                href={facebookHref}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-lg text-ink underline decoration-accent decoration-2 underline-offset-4"
              >
                Yumi na Facebooku
                <Facebook className="h-4 w-4 text-accent" />
              </a>
            </div>
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.45em] text-accent">Ocena Google</p>
              <div className="mt-2 flex items-center gap-3 text-lg text-ink">
                <span>5,0</span>
                <span className="inline-flex items-center gap-1 text-accent">
                  <Star className="h-4 w-4 fill-accent" />
                  <Star className="h-4 w-4 fill-accent" />
                  <Star className="h-4 w-4 fill-accent" />
                  <Star className="h-4 w-4 fill-accent" />
                  <Star className="h-4 w-4 fill-accent" />
                </span>
                <span className="text-muted">8 opinii</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-2">
              <MapPin className="h-4 w-4 text-accent" />
              Wołomin, Legionów 11
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-2">
              <Clock3 className="h-4 w-4 text-accent" />
              Codzienna dostawa wybranych produktów
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-2">
              <Phone className="h-4 w-4 text-accent" />
              Zapytaj o dostępność przez Facebook
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-white/80 bg-white p-3 shadow-soft">
          <iframe
            title="Mapa Yumi - Legionów 11, Wołomin"
            src={mapHref}
            className="h-[560px] w-full rounded-[1.4rem] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}