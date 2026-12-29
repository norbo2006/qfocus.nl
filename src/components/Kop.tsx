import type { ReactNode } from 'react';

// Ontwerp v2 (29-12): redactionele opzet. Veel wit, navy als inkt, oranjerood alleen als precies accent
// (nummers, dunne lijnen, de hoofdknop). Koppen in Urbanist, lopende tekst in Open Sans.
export function H1({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h1 className={`text-[clamp(44px,6.4vw,96px)] leading-[0.98] tracking-[-0.035em] ${className}`}>{children}</h1>
  );
}

export function H2({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h2 id={id} className={`text-[clamp(34px,4vw,56px)] leading-[1.04] tracking-[-0.03em] ${className}`}>
      {children}
    </h2>
  );
}

export function Subtitel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-display text-[clamp(21px,1.9vw,27px)] leading-[1.4] font-light ${className}`}>{children}</p>
  );
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] min-[2200px]:max-w-[1440px] px-6 md:px-12 lg:px-16 ${className}`}>{children}</div>;
}

// Klein label boven een sectie: nummer in oranjerood, naam in navy, op een dunne lijn.
export function Label({ nummer, children, licht = false }: { nummer?: string; children: ReactNode; licht?: boolean }) {
  return (
    <p
      className={`flex items-baseline gap-4 border-t pt-5 text-[14px] font-bold tracking-[0.14em] uppercase ${licht ? 'border-white/25 text-white' : 'border-navy text-navy'}`}
    >
      {nummer && <span className="text-focus">{nummer}</span>}
      <span>{children}</span>
    </p>
  );
}

// Vaste opbouw van een sectie: label, daaronder kop links en inleiding rechts.
export function SectieKop({
  nummer,
  label,
  titel,
  intro,
  id,
  licht = false,
  rechts,
}: {
  nummer?: string;
  label: string;
  titel: ReactNode;
  intro?: ReactNode;
  id?: string;
  licht?: boolean;
  rechts?: ReactNode;
}) {
  return (
    <div>
      <Label nummer={nummer} licht={licht}>
        {label}
      </Label>
      <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-12">
        <H2 id={id} className={`lg:col-span-7 ${licht ? 'text-white' : ''}`}>
          {titel}
        </H2>
        {(intro || rechts) && (
          <div className="self-end lg:col-span-5">
            {intro && <p className={`text-[19px] leading-relaxed ${licht ? 'text-op-navy' : 'text-tekst'}`}>{intro}</p>}
            {rechts && <div className={intro ? 'mt-6' : ''}>{rechts}</div>}
          </div>
        )}
      </div>
    </div>
  );
}
