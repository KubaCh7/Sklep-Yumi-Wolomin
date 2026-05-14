import { Footer } from './layout/Footer';
import { Header } from './layout/Header';
import { HeroSection } from './layout/HeroSection';
import { SectionGrid } from './layout/SectionGrid';
import { VisitSection } from './layout/VisitSection';
import Reviews from './components/Reviews';

import bbqMarinadeImage from '../assets/bbq-marinade.jpg';
import bbqPasteImage from '../assets/bbq-paste.jpg';
import bbqSatayImage from '../assets/bbq-satay.jpg';
import bbqSpicyImage from '../assets/bbq-spicy.jpg';
import bbqSteakImage from '../assets/bbq-steak.jpg';
import coffeeG7Image from '../assets/coffee-g7.jpg';
import coffeeSangtaoImage from '../assets/coffee-sangtao.jpg';
import drinkAloeMangoImage from '../assets/drink-aloe-mango.jpg';
import drinkAloeOriginalImage from '../assets/drink-aloe-original.jpg';
import drinkBasilPitaImage from '../assets/drink-basil-pita.jpg';
import drinkBasilWatermelonImage from '../assets/drink-basil-watermelon.jpg';
import drinkCherryImage from '../assets/drink-cherry.jpg';
import drinkCoconutImage from '../assets/drink-coconut.jpg';
import drinkCoconutStrawberryImage from '../assets/drink-coconut-strawberry.jpg';
import drinkOkfMelonImage from '../assets/drink-okf-melon.jpg';
import drinkSoursopImage from '../assets/drink-soursop.jpg';
import phoBanhImage from '../assets/pho-banh.jpg';
import phoBoImage from '../assets/pho-bo.jpg';
import phoGaImage from '../assets/pho-ga.jpg';
import phoLamiImage from '../assets/pho-lami.jpg';
import phoRiceyImage from '../assets/pho-ricey.jpg';
import ramenBuldakImage from '../assets/ramen-buldak.jpg';
import ramenJinImage from '../assets/ramen-jin.jpg';
import snacksRackImage from '../assets/snacks-rack.jpg';
import srirachaImage from '../assets/sriracha.jpg';
import storefrontImage from '../assets/storefront.jpg';
import teaShelfImage from '../assets/tea-shelf.jpg';

const facebookHref = 'https://www.facebook.com/p/Yumi-Sklep-Azjatycki-61584320797141/';
const mapHref = 'https://www.google.com/maps?q=Legion%C3%B3w%2011%2C%2005-200%20Wo%C5%82omin&output=embed';

function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header facebookHref={facebookHref} />
      <main>
        <HeroSection heroImage={storefrontImage} facebookHref={facebookHref} mapHref="#kontakt" />

        <section className="border-b border-line/80 bg-paper py-10">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2rem] border border-white/80 bg-white/70 p-4 shadow-soft sm:p-6">
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  'japońskie, koreańskie, tajskie i wietnamskie produkty',
                  'BBQ, pho, napoje, kawa, herbata i słodycze',
                  'lokalna półka sezonowa i nowości z Azji',
                ].map((item) => (
                  <div key={item} className="rounded-[1.35rem] border border-line bg-paperSoft p-5">
                    <p className="text-sm leading-7 text-muted">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <SectionGrid
          id="bbq"
          overline="Sezon grillowy"
          title="Grill z"
          accent="azjatyckim twistem."
          description="Coraz cieplejsze dni mogą oznaczać tylko jedno - sezon grillowy właśnie się zaczyna. Wpadnij po wyjątkowe sosy BBQ i marynaty prosto z Azji i zaskocz znajomych podczas pierwszego grilla tej wiosny."
          items={[
            {
              title: 'Korean Spicy BBQ Sauce',
              description: 'Pikantny koreański sos do stir-fry i marynowania - wyrazisty, lekko dymny i gotowy do grilla.',
              image: bbqSpicyImage,
              alt: 'Butelka Korean Spicy BBQ Sauce',
              tag: 'BBQ',
            },
            {
              title: 'Korean BBQ Marinade',
              description: 'Klasyczna koreańska marynata bulgogi - słodko-słona, do wołowiny i kurczaka.',
              image: bbqMarinadeImage,
              alt: 'Butelka Korean BBQ Marinade',
              tag: 'BBQ',
            },
            {
              title: 'Korean Galbi Pasta',
              description: 'Gęsta pasta do żeberek galbi - wystarczy natarcie mięsa przed grillowaniem.',
              image: bbqPasteImage,
              alt: 'Słoik Korean Galbi Pasta',
              tag: 'BBQ',
            },
            {
              title: 'Bar-B-Q Steak Sauce',
              description: 'Tajski sos BBQ do steków i grillowanych warzyw - głęboki, dymny aromat.',
              image: bbqSteakImage,
              alt: 'Butelka Bar-B-Q Steak Sauce',
              tag: 'BBQ',
            },
            {
              title: 'Mix Satay Sauce',
              description: 'Orzechowy sos satay do szaszłyków i grillowanego kurczaka - gotowy do użycia.',
              image: bbqSatayImage,
              alt: 'Słoik Mix Satay Sauce',
              tag: 'BBQ',
            },
          ]}
        />

        <SectionGrid
          id="napoje"
          overline="Orzeźwienie prosto z Azji"
          title="Coś innego niż"
          accent="klasyczne napoje."
          description="Szukasz czegoś wyjątkowego na upały? Odkryj naszą bogatą ofertę azjatyckich napojów - od gazowanych okfów, przez wodę kokosową, aloe vera, po egzotyczny soursop."
          items={[
            {
              title: 'Sagiko Soursop',
              description: 'Egzotyczny smak flaszowca z kawalkami owocu - coś zupełnie innego niż standard.',
              image: drinkSoursopImage,
              alt: 'Napój Sagiko Soursop',
              tag: 'Napoje',
            },
            {
              title: 'OKF Sparkling Melon',
              description: 'Gazowany napój o smaku melona - lekki i orzeźwiający, idealnie schłodzony.',
              image: drinkOkfMelonImage,
              alt: 'Butelka OKF Sparkling Melon',
              tag: 'Napoje',
            },
            {
              title: 'Pita Basil Seed Drink',
              description: 'Napój z nasionami chia i bazylii w smaku ananasa, marakui i truskawki - prosto z Tajlandii.',
              image: drinkBasilPitaImage,
              alt: 'Napój Pita Basil Seed Drink',
              tag: 'Napoje',
            },
            {
              title: 'Jus Cool Coconut Milk',
              description: 'Mleko kokosowe z nutą coco i smakiem truskawkowym - kremowe i owocowe.',
              image: drinkCoconutStrawberryImage,
              alt: 'Napój kokosowy',
              tag: 'Napoje',
            },
            {
              title: 'CoolTime Basil Seed Watermelon',
              description: 'Napój arbuzowy z nasionami bazylii - ciekawa konsystencja, tropikalny smak.',
              image: drinkBasilWatermelonImage,
              alt: 'Napój arbuzowy z bazylią',
              tag: 'Napoje',
            },
          ]}
        />

        <SectionGrid
          id="pho"
          overline="Zrób domowe pho"
          title="Aromatyczny bulion, makaron ryżowy,"
          accent="świeże dodatki."
          description="Wszystkie składniki do przygotowania klasycznej wietnamskiej zupy pho znajdziesz u nas - makaron ryżowy, mieszanki przypraw do bulionu, sosy i pasty nadające głębi smaku."
          items={[
            {
              title: 'Oh! Ricey Bánh Phở',
              description: 'Wietnamski makaron ryżowy do pho - bezglutenowy, 500 g.',
              image: phoRiceyImage,
              alt: 'Makaron ryżowy Oh! Ricey Bánh Phở',
              tag: 'Pho',
            },
            {
              title: 'Bánh Phở 3 mm',
              description: 'Tradycyjny suchy makaron ryżowy z Tajlandii - szerokie wstążki, 400 g.',
              image: phoBanhImage,
              alt: 'Makaron Bánh Phở 3 mm',
              tag: 'Pho',
            },
            {
              title: 'LaMi Phở Rice Noodles',
              description: 'Delikatny makaron ryżowy w klasycznej wersji - 500 g.',
              image: phoLamiImage,
              alt: 'Makaron LaMi Phở Rice Noodles',
              tag: 'Pho',
            },
            {
              title: 'Barona Phở Bò',
              description: 'Mieszanka przypraw do bulionu wołowego phở bò - pełny, tradycyjny smak.',
              image: phoBoImage,
              alt: 'Przyprawa Barona Phở Bò',
              tag: 'Pho',
            },
            {
              title: 'Barona Phở Gà',
              description: 'Aromatyczna baza do bulionu z kurczaka phở gà - gotowa w kilkanaście minut.',
              image: phoGaImage,
              alt: 'Przyprawa Barona Phở Gà',
              tag: 'Pho',
            },
          ]}
        />

        <SectionGrid
          id="kawa-herbata"
          overline="Kawa i herbata"
          title="Chłodne dni najlepiej smakują z"
          accent="kubkiem w dłoni."
          description="Kawy o głębokim aromacie i delikatne lub intensywne herbaty - od matchy i jaśminowej, po wietnamską G7 i Sáng Tạo z palarni Trung Nguyên."
          items={[
            {
              title: 'Półka z herbatami',
              description: 'Matcha latte, red date, ginger turmeric, jaśminowa, longjing, hong cha - pełna ściana smaków.',
              image: teaShelfImage,
              alt: 'Półka z herbatami Yumi',
              tag: 'Herbata',
            },
            {
              title: 'Trung Nguyên Sáng Tạo',
              description: 'Wietnamska kawa palona Sáng Tạo, 340 g - głęboka, lekko czekoladowa.',
              image: coffeeSangtaoImage,
              alt: 'Kawa Trung Nguyên Sáng Tạo',
              tag: 'Kawa',
            },
            {
              title: 'G7 3in1 Instant',
              description: 'Kultowa wietnamska kawa rozpuszczalna 3w1 - idealna na poranek w biegu.',
              image: coffeeG7Image,
              alt: 'Kawa G7 3in1 Instant',
              tag: 'Kawa',
            },
          ]}
          columnsClassName="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        />

        <SectionGrid
          id="dodatki"
          overline="Przekąski i dodatki"
          title="Chrupiemy po azjatycku,"
          accent="mamy też coś do sosów."
          description="Słodycze, przekąski, dodatki do ramenów i ostre sosy, które domykają cały koszyk."
          items={[
            {
              title: 'Ramen Buldak',
              description: 'Pikantny klasyk dla fanów ostrego jedzenia i szybkiej kolacji.',
              image: ramenBuldakImage,
              alt: 'Ramen Buldak',
              tag: 'Przekąski',
            },
            {
              title: 'Ramen Jin',
              description: 'Koreański ramen z wyważoną ostrością i głębokim bulionem.',
              image: ramenJinImage,
              alt: 'Ramen Jin',
              tag: 'Przekąski',
            },
            {
              title: 'Sriracha',
              description: 'Ostry sos do makaronów, ryżu i wszystkiego, co potrzebuje charakteru.',
              image: srirachaImage,
              alt: 'Sos sriracha',
              tag: 'Sosy',
            },
            {
              title: 'Snack rack',
              description: 'Słodycze, żelki, suszone owoce i drobne przekąski z różnych stron Azji.',
              image: snacksRackImage,
              alt: 'Półka ze słodyczami i przekąskami',
              tag: 'Snacks',
            },
          ]}
          columnsClassName="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        />

        <Reviews />
        <VisitSection mapHref={mapHref} facebookHref={facebookHref} />
      </main>
      <Footer />
    </div>
  );
}

export default App;