import type { ReactNode } from 'react';

// Vaste koppen uit het designsysteem, zodat elke pagina dezelfde schaal gebruikt.
export function H1({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h1 className={`text-[clamp(48px,7.4vw,112px)] leading-[0.95] tracking-[-0.04em] ${className}`}>{children}</h1>
  );
}

export function H2({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h2 id={id} className={`text-[clamp(36px,4.6vw,64px)] leading-[1.04] tracking-[-0.03em] ${className}`}>
      {children}
    </h2>
  );
}

export function Subtitel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-display text-[clamp(22px,2.2vw,30px)] leading-[1.35] font-light ${className}`}>{children}</p>
  );
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] min-[2200px]:max-w-[1440px] px-6 md:px-12 lg:px-16 ${className}`}>{children}</div>;
}
