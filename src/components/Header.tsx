import { useEffect, useState } from 'react';
import { navigatie, type Route } from '../content/site';

export function Logo({ variant }: { variant: 'kleur' | 'rood-wit' }) {
  const src = variant === 'kleur' ? '/img/qfocus-logo.svg' : '/img/qfocus-logo-rood-wit.svg';
  return <img src={src} alt="QFocus" width={270} height={62} className="block h-8 w-auto md:h-9" />;
}

// Ontwerp v2: witte kopbalk met een dunne lijn, logo in kleur. Contact als enige knop.
export function Header({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const sluit = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', sluit);
    return () => window.removeEventListener('keydown', sluit);
  }, [open]);

  const actief = (r?: Route) => {
    if (!r) return undefined;
    if (r === '/expertise' && route === '/expertise/praktijkcases') return undefined;
    return route === r || route.startsWith(r + '/') ? 'page' : undefined;
  };
  const links = [...navigatie, { label: 'Contact', href: '/contact', route: '/contact' as Route }];

  return (
    <header className="relative z-20 border-b border-lijn bg-white text-navy">
      <div className="mx-auto flex max-w-[1280px] min-[2200px]:max-w-[1440px] items-center justify-between gap-6 px-6 py-5 md:px-12 lg:px-16">
        <a href="/" aria-label="QFocus, naar de homepage" className="shrink-0">
          <Logo variant="kleur" />
        </a>
        <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-9 text-[17px] font-semibold md:flex">
          {navigatie.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={actief(l.route)}
              className="decoration-focus decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/contact"
            aria-current={actief('/contact')}
            className="inline-flex min-h-11 items-center rounded-lg bg-navy px-5 text-[17px] font-bold text-white transition-colors hover:bg-navy-diep"
          >
            Contact
          </a>
        </nav>
        <button
          type="button"
          className="min-h-11 rounded-lg border border-navy px-4 text-[17px] font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="mobiel-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Sluiten' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobiel-menu" aria-label="Mobiele navigatie" className="border-t border-lijn px-6 pb-6 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={actief(l.route)}
              onClick={() => setOpen(false)}
              className="block border-b border-lijn py-4 font-display text-[26px] font-extrabold aria-[current=page]:text-focus-donker"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
