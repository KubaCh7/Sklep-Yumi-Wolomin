import { BrandMark } from '../components/BrandMark';

export function Footer() {
  return (
    <footer className="bg-paper py-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <BrandMark compact />
        <p className="text-sm text-muted">ul. Legionów 11, 05-200 Wołomin · © 2026 Yumi. Wszystkie prawa zastrzeżone.</p>
      </div>
    </footer>
  );
}