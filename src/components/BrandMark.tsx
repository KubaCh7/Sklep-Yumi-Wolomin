import type { ReactNode } from 'react';

interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

export function BrandMark({ compact = false, className = '' }: BrandMarkProps): ReactNode {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-white/80 shadow-sm">
        <div className="absolute inset-1 rounded-[14px] border border-accent/20" />
        <span className="font-display text-2xl font-bold text-accent">Y</span>
      </div>
      <div className="leading-none">
        <div className={`font-display font-bold text-3xl text-accent ${compact ? 'text-2xl' : ''}`}>
          Yumi
        </div>
        <div className="mt-1 text-[0.65rem] uppercase tracking-[0.45em] text-muted">
          Sklep Azjatycki · Wołomin
        </div>
      </div>
    </div>
  );
}