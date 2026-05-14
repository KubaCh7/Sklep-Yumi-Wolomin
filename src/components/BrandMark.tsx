import React from 'react';
import type { ReactNode } from 'react';
import profilePicture from '../../assets/Profile picture.jpg';

interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

export function BrandMark({ compact = false, className = '' }: BrandMarkProps): ReactNode {
  const [logoVisible, setLogoVisible] = React.useState<boolean>(true);

  const handleLogoError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    event.preventDefault();
    setLogoVisible(false);
  };

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="relative flex h-14 w-14 flex-none items-center justify-center overflow-hidden rounded-sm border border-[#d7c8b8] bg-[#e8ddd2]">
        {logoVisible ? (
          <img
            src={profilePicture}
            alt="Logo sklepu Yumi"
            className="h-full w-full object-cover"
            onError={handleLogoError}
          />
        ) : (
          <span className="text-sm font-semibold text-[#5e3f2f]">Yumi</span>
        )}
      </div>
      <div className="leading-none">
        <div className={`font-display font-bold text-[#dd1010] ${compact ? 'text-5xl' : 'text-6xl'}`}>
          Yumi
        </div>
        <div className="mt-1 text-[0.7rem] uppercase tracking-[0.35em] text-[#8f6f5d]">
          Sklep Azjatycki
        </div>
      </div>
    </div>
  );
}