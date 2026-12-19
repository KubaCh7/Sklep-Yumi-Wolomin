---
name: strona-sklep
description: Styl i struktura, w jakim Kuba robi strony dla firm (sklep, gastro, salon, usługi, lokalny biznes). Jednostronicowa wizytówka, React + Vite + Tailwind, serif w nagłówkach, bardzo duże zaokrąglenia, rozstrzelone małe nadtytuły, karty z ofertą, opinie, sekcja z adresem i mapą. Kolory są zawsze dobierane pod klienta, nie z wzorca. Użyj za każdym razem, gdy Kuba robi stronę dla jakiejś firmy lub klienta, nawet jeśli nie pada nazwa skilla.
---

# strona-sklep (styl Kuby)

Wzorzec: https://sklep-yumi.vercel.app/ (repo `KubaCh7/Sklep-Yumi-Wolomin`). Z niego bierzesz **styl, układ i strukturę kodu**. **Kolorów nie bierzesz.** Paleta jest osobna dla każdego klienta (z jego logo/brandingu). Kolory Yumi (beż i czerwień) to tylko przykład.

Jedna strona, polski, bez backendu. Cel: ktoś wchodzi, widzi co firma oferuje, gdzie jest i kiedy otwarte.

## Kiedy używać
- Każda strona dla firmy, klienta, lokalnego biznesu.
- NIE dla sklepu z koszykiem i płatnościami. To inny projekt, powiedz to wprost.

## Stack
- Vite + React 18 + TypeScript + Tailwind 3 + `lucide-react`. Nic więcej.
- Skrypty: `dev`, `build` (`tsc -b && vite build`), `preview`. Deploy: Vercel.
- `.gitignore` od pierwszego commita (`node_modules`, `dist`, `*.tsbuildinfo`). W Yumi trzeba było potem czyścić repo.
- Obrazy w `assets/`, importowane w `App.tsx`.

## Struktura kodu
```
src/
  App.tsx              # wszystkie dane (oferta, linki) + składanie sekcji
  index.css            # import fontów, @tailwind, body, .font-display
  components/          # BrandMark, ProductCard, SectionHeader, SocialLinks, Reviews
  layout/              # Header, HeroSection, SectionGrid, VisitSection, Footer
```
Dane w `App.tsx`, komponenty głupie. Nowa kategoria = nowy `<SectionGrid id=... items={[...]}/>`.

## Styl (to jest ten "wygląd Kuby", niezależny od koloru)
- **Typografia:** serif w nagłówkach (`font-display`, np. Cormorant Garamond), sans do tekstu (Inter). H1 duży (`text-5xl sm:text-7xl`), `leading-[0.95]`.
- **Tytuł sekcji:** dwie części. Zwykła + `italic` w kolorze akcentu ("Smaki Azji *w sercu Wołomina.*").
- **Nadtytuł (overline):** `text-xs uppercase tracking-[0.55em]` w kolorze akcentu.
- **Zaokrąglenia duże:** karty `rounded-[1.5rem]`, panele i zdjęcia `rounded-[2rem]`, przyciski i plakietki `rounded-full`.
- **Panele:** półprzezroczyste jasne tło, cienka ramka, miękki cień (`0 18px 50px` z rozmytym, ciepłym kolorem), zdjęcie w ramce z paddingiem `p-3`.
- **Karta oferty:** zdjęcie ~250 px `object-cover`, mały tag w akcencie, tytuł serif, krótki opis w kolorze `muted`. Hover: karta `-translate-y-1`, zdjęcie zoom 1.03. `loading="lazy"`.
- **Sekcje:** oddzielone cienką linią (`border-b`), padding `py-16 sm:py-20 lg:py-24`, kontener `max-w-7xl px-4 sm:px-6 lg:px-8`.
- **Header:** `sticky`, `backdrop-blur`, logo, nawigacja kotwicowa (od `lg`), pigułka z adresem, główny przycisk.
- **Tło:** delikatna tekstura z dwóch radialnych gradientów w kolorze akcentu i tekstu (5-8% krycia), plus plama `blur-3xl` za zdjęciem w hero.
- **Jedna sekcja kontrastowa:** opinie na ciemnym tle, żeby przełamać rytm.
- **Przyciski:** główny wypełniony akcentem, drugi jasny z ramką. Oba `hover:-translate-y-0.5`.
- Ikony wyłącznie `lucide-react`, małe (`h-4 w-4`), w kolorze akcentu.

## Paleta (dobierz pod klienta)
Zdefiniuj w `tailwind.config.ts` te same **role**, zmień tylko wartości:

| rola | do czego |
|---|---|
| `paper`, `paperSoft` | tło strony i kafelków |
| `card` | tło karty |
| `ink` | tekst główny |
| `muted` | tekst pomocniczy |
| `accent`, `accentSoft` | nadtytuły, italic, przyciski, ikony, plama w hero |
| `line` | ramki i separatory |

Zasady: jasne, ciepłe lub neutralne tło, jeden mocny akcent, reszta stonowana. Akcent bierz z logo klienta. Brak logo = zapytaj Kubę, nie zgaduj. Sprawdź kontrast tekstu `muted` na `paper`.

## Kolejność sekcji
1. Header
2. Hero: plakietka z oceną, H1 z italic akcentem, opis, 2 CTA, godziny, linki, zdjęcie lokalu
3. Pasek 3 kafelków "co mamy"
4. Kategorie oferty (każda `SectionGrid`, 3-5 kart)
5. Opinie (tylko prawdziwe, bez pustych)
6. Odwiedź nas: adres, godziny, FB/IG, ocena, iframe mapy
7. Footer: logo, adres, © z `new Date().getFullYear()`

## Jak zrobić stronę dla nowej firmy
1. Zbierz od Kuby dane, nie wymyślaj: nazwa, adres, godziny, FB/IG, telefon, ocena i opinie z Google, kategorie oferty, zdjęcia, logo. Brak zdjęć = zapytaj, nie wstawiaj stockowych udających ich towar.
2. Skopiuj strukturę, ustaw paletę z logo klienta, fonty zostaw (albo zmień tylko jeśli branża krzyczy o czymś innym).
3. Podmień treści w `App.tsx`, `HeroSection`, `VisitSection`, `Footer`, `index.html` (`<title>`, `meta description`, `lang="pl"`, `og:image`, favicon).
4. Mapa: `https://www.google.com/maps?q=<adres zakodowany>&output=embed`.
5. `npm install && npm run build`, sprawdź na 320 px i na desktopie.

## Błędy z Yumi (nie powtarzaj)
- Ocena i liczba opinii wklepane w 4 plikach. Trzymaj w jednym miejscu.
- Godziny otwarcia wklepane w 7 `<li>`. Zrób tablicę i `map`.
- Rok i sezonowe CTA na sztywno.
- Literówki i ucięte zdania w opisach. Przeczytaj teksty przed oddaniem.
- `tsbuildinfo`, `vite.config.js`, `vite.config.d.ts` w repo.
- Każdy link w nawigacji musi mieć sekcję z tym `id`.
- Brak `og:image`, favicon i sensownych `alt`.

## Zasady dla Claude
- Na starcie powiedz Kubie "lecę wg strona-sklep" i co z niego bierzesz.
- Nie kopiuj treści, nazw, zdjęć, opinii ani kolorów Yumi.
- Prośba spoza zakresu (sklep online, rezerwacje, CMS): powiedz, że ten wzorzec tego nie robi.
