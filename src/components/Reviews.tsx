import React from 'react';
import { Star } from 'lucide-react';

export interface Review {
  id: string;
  author: string;
  meta?: string;
  when: string;
  text: string;
  stars: number;
}

const initialReviews: Review[] = [
  {
    id: 'r1',
    author: 'Bartek M',
    meta: 'Lokalny przewodnik · 18 opinii · 1 zdjęcie',
    when: '2 miesiące temu',
    text: 'Fajny sklep, dobrze zaopatrzony. Jest w ofercie sporo rzeczy, za którymi trzeba się nabiegać, żeby je znaleźć. Ceny rozsądne',
    stars: 4,
  },
  {
    id: 'r2',
    author: 'Grzegorz Wróblewski',
    when: '4 miesiące temu',
    text: 'Mały fajny sklepik gdzie znajdziemy wszystkie najpotrzebniejsze rzeczy :-) ',
    stars: 4,
  },
  {
    id: 'r3',
    author: 'Agnieszka',
    when: 'miesiąc temu',
    text: 'Uwielbiam, blisko i cudnie zaopatrzony. I polecam kimchi z lodówki ❤️❤️❤️',
    stars: 5,
  },
  {
    id: 'r4',
    author: 'Ewa Denkiewicz',
    meta: '13 opinii · 3 zdjęcia',
    when: 'miesiąc temu',
    text: 'Super obsługa, dobrze zaopatrzony :)',
    stars: 5,
  },
  {
    id: 'r5',
    author: 'Adam Trociewicz',
    meta: '8 opinii · 1 zdjęcie',
    when: '2 miesiące temu',
    text: 'Bardzo dobrze zaopatrzony. Pyszne kimchi i sajgonki.',
    stars: 5,
  },
  {
    id: 'r6',
    author: 'Aleksandra Wróblewska',
    when: '2 miesiące temu',
    text: '',
    stars: 5,
  },
  {
    id: 'r7',
    author: 'Khánh Ly Tran',
    when: '3 miesiące temu',
    text: '',
    stars: 5,
  },
  {
    id: 'r8',
    author: 'Mariusz Dang',
    when: '4 miesiące temu',
    text: '',
    stars: 5,
  },
];

export function Reviews() {
  const reviews = initialReviews.filter((review) => review.text.trim().length > 0).slice(0, 5);

  return (
    <section id="opinie" className="border-b border-[#715244] bg-[#5a3a2e] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="flex-1">
            <p className="text-xs uppercase tracking-[0.35em] text-[#e6a34d]">Opinie Google</p>
            <h2 className="mt-2 font-display text-5xl leading-[0.95] text-[#f2e7df] sm:text-6xl">
              5,0 z 5 - i to nie przypadek.
            </h2>
          </div>
          <div className="flex items-center gap-3 text-sm text-[#e7d6cb]">
            <div className="inline-flex items-center gap-1 text-[#ff2020]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span>8 opinii</span>
          </div>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((r) => (
            <article key={r.id} className="border border-[#7a5a4b] bg-[#664437]/70 p-5 text-[#e8d9cf]">
              <div className="inline-flex items-center gap-1 text-[#ff2020]">
                {Array.from({ length: r.stars }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-3 text-[1.02rem] leading-8">„{r.text}”</p>
              <div className="mt-4 text-sm text-[#cfb8aa]">
                <span className="font-semibold text-[#ebdfd8]">{r.author}</span>
                <span> · {r.when}</span>
              </div>
              {r.meta ? <div className="mt-1 text-xs text-[#bea598]">{r.meta}</div> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
