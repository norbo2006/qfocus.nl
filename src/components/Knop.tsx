import type { ReactNode } from 'react';

type Variant = 'focus' | 'wit' | 'navy' | 'rand';

const stijl: Record<Variant, string> = {
  // 19px vet: wit op oranjerood telt dan als grote tekst (WCAG AA, 3:1).
  focus: 'bg-focus text-white hover:bg-focus-donker',
  wit: 'bg-white text-navy hover:bg-op-navy',
  navy: 'bg-navy text-white hover:bg-navy-diep',
  rand: 'border-2 border-navy text-navy hover:bg-navy hover:text-white',
};

export function Knop({ href, children, variant = 'focus' }: { href: string; children: ReactNode; variant?: Variant }) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-14 items-center gap-3 rounded-lg px-7 py-3 text-[19px] leading-tight font-bold no-underline transition-colors ${stijl[variant]}`}
    >
      {children}
      <span aria-hidden="true">→</span>
    </a>
  );
}

export function TekstLink({ href, children, licht = false }: { href: string; children: ReactNode; licht?: boolean }) {
  return (
    <a
      href={href}
      className={`group inline-flex min-h-11 items-center gap-2 font-semibold transition-colors ${licht ? 'text-white hover:text-op-navy' : 'text-navy hover:text-focus-donker'}`}
    >
      <span className="focus-streep">{children}</span>
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}
