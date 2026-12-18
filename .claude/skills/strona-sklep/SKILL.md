---
name: strona-sklep
description: Buduje jednostronicową stronę wizytówkę dla lokalnej firmy (sklep, kawiarnia, usługi) w stylu sklep-yumi.vercel.app. React + Vite + Tailwind, ciepłe papierowe tło, serif w nagłówkach, karty produktów, opinie Google, sekcja "Odwiedź nas" z mapą. Użyj, gdy Kuba robi stronę dla jakiejś firmy, klienta albo lokalnego biznesu, nawet jeśli nie pada nazwa skilla.
---

# strona-sklep

Wzorzec: https://sklep-yumi.vercel.app/ (repo `KubaCh7/Sklep-Yumi-Wolomin`). Jedna strona, polski, bez backendu, bez koszyka. Cel: klient wchodzi, widzi co jest w ofercie, gdzie jest sklep i kiedy otwarte.

## Kiedy używać
- Strona dla firmy z fizyczną lokalizacją (sklep, gastro, salon, warsztat).
- Klient chce "coś prostego, żeby było widać w Google".
- NIE dla sklepu z płatnościami i koszykiem. To inny projekt, nie udawaj że ten wzorzec to ogarnia.

## Stack
- Vite + React 18 + TypeScript + Tailwind 3 + `lucide-react` (ikony). Zero innych bibliotek.
- `package.json` scripts: `dev`, `build` (`tsc -b && vite build`), `preview`.
- Deploy: Vercel, zwykły build Vite. Nie commituj `node_modules` ani `dist` (w Yumi to zepsuło build, trzeba było czyścić). `.gitignore` od pierwszego commita.
- Obrazy w `assets/`, importowane w `App.tsx` (Vite je hashuje).

## Struktura
```
src/
  App.tsx              # wszystkie dane (produkty, linki) + składanie sekcji
  index.css            # import fontów, @tailwind, body, .font-display
  components/
    BrandMark.tsx      # logo + nazwa + podpis, fallback na tekst gdy obraz nie załaduje
    ProductCard.tsx    # karta: zdjęcie, tag, tytuł, opis
    SectionHeader.tsx  # overline + tytuł z kursywnym akcentem + opis
    SocialLinks.tsx    # przyciski Facebook / Dojazd / ocena
    Reviews.tsx        # opinie z Google, ciemna sekcja
  layout/
    Header.tsx         # sticky, nawigacja kotwicowa, przycisk FB
    HeroSection.tsx    # H1, opis, 2 CTA, zdjęcie lokalu
    SectionGrid.tsx    # wspólna sekcja: nagłówek + siatka ProductCard
    VisitSection.tsx   # adres, godziny, FB, ocena, iframe mapy
    Footer.tsx
```
Zasada: dane w `App.tsx`, komponenty głupie. Nowa kategoria = nowy `<SectionGrid id=... items={[...]}/>`, nic więcej.

## Styl (Tailwind `extend`)
Kolory: `paper #f3ede6`, `paperSoft #f8f3ec`, `ink #2f241f`, `muted #735c52`, `accent #f21f1f`, `accentSoft #ffe2e0`, `card #fff9f3`, `line #e7ddd0`.
Cień `soft: 0 18px 50px rgba(65,39,29,.08)`. Tło `texture`: dwa radialne gradienty (akcent i ink, 5-8% krycia).
Fonty: nagłówki Cormorant Garamond (`font-display`), tekst Inter. Import z Google Fonts w `index.css`.
Detale, które robią wygląd:
- Nagłówek sekcji: `overline` małymi literami z `tracking-[0.55em]` w kolorze akcentu, tytuł serif, druga część tytułu `italic text-accent`.
- Zaokrąglenia duże: karty `rounded-[1.5rem]`, panele `rounded-[2rem]`, przyciski `rounded-full`.
- Karta produktu: zdjęcie `h-[250px] object-cover`, `hover:-translate-y-1`, zoom 1.03 na zdjęciu, `loading="lazy"`.
- Sekcje oddzielone `border-b border-line/80`, padding `py-16 sm:py-20 lg:py-24`, kontener `max-w-7xl px-4 sm:px-6 lg:px-8`.
- Sekcja opinii celowo ciemna (brąz `#5a3a2e`) dla kontrastu.

## Kolejność sekcji
1. Header (logo, nav, adres, Facebook)
2. Hero: plakietka z oceną, H1 "Smaki X / w sercu Miasta.", opis, CTA sezonowe + "Jak dojechać", godziny, linki
3. Pasek 3 kafelków z krótkim "co mamy"
4. Kategorie produktów (każda `SectionGrid`, 3-5 kart, kolumny `xl:grid-cols-5/4/3` zależnie od liczby)
5. Opinie
6. Odwiedź nas (adres, godziny, mapa)
7. Footer z adresem i © rokiem

## Jak zrobić stronę dla nowej firmy
1. **Zbierz od Kuby dane, nie wymyślaj**: nazwa, miasto i adres, godziny, link FB/Instagram, telefon, ocena i opinie z Google (prawdziwe), kategorie oferty, zdjęcia. Brak zdjęć = zapytaj, nie wstawiaj stockowych udających ich towar.
2. Skopiuj strukturę, zmień `tailwind.config.ts` (kolory z logo klienta, `accent` pod ich branding), fonty jeśli branża tego wymaga (serwis auto nie powinien wyglądać jak papierowa księgarnia).
3. Podmień treści w `App.tsx`, `HeroSection`, `VisitSection`, `Footer`, `index.html` (`<title>`, `meta description`, `lang="pl"`).
4. Mapa: `https://www.google.com/maps?q=<adres zakodowany>&output=embed`.
5. Opinie: tylko prawdziwe, z autorem i datą. Puste opinie (same gwiazdki) odfiltruj, jak robi `Reviews.tsx`. Średnią i liczbę opinii trzymaj w jednym miejscu, nie w pięciu (w Yumi "5,0 · 8 opinii" jest wklepane w 4 plikach, nie powtarzaj tego).
6. `npm install && npm run build`, sprawdź w przeglądarce na telefonie (320 px) i desktopie.

## Pułapki z Yumi (nie powtarzaj)
- Rok w stopce i "Sezon grillowy 2026" wpisane na sztywno. Rok bierz z `new Date().getFullYear()`, sezonowe CTA zmieniaj świadomie.
- Godziny otwarcia wklepane 7 razy w `<li>`. Zrób tablicę.
- Literówki w opisach produktów ("kawalkami", "flaszowca", "tej w..." ucięte zdanie). Przeczytaj teksty przed oddaniem.
- `tsconfig*.tsbuildinfo` i `vite.config.js/.d.ts` są w repo i nie powinny. Do `.gitignore`.
- Pozycje nawigacji nie obejmują "Kawa i herbata"/"Dodatki" spójnie z sekcjami. Sprawdź, czy każdy link kotwicowy ma sekcję z tym `id`.
- Brak `og:image`, favicon i `alt` generycznych. Dodaj, klient to zobaczy przy udostępnianiu linku.

## Zasady dla Claude
- Mów Kubie na starcie, że używasz tego skilla ("lecę wg strona-sklep") i co z niego bierzesz.
- Nie kopiuj treści, nazw, zdjęć ani opinii Yumi do strony innej firmy. Bierzesz strukturę i styl.
- Jeśli klient chce czegoś spoza zakresu (sklep online, rezerwacje, CMS), powiedz wprost, że ten wzorzec tego nie robi, i zaproponuj osobne rozwiązanie.
