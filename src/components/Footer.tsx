import { contact, themas } from '../content/site';
import { Logo } from './Header';

const menu = [
  { label: 'Home', href: '/' },
  { label: 'Aanpak', href: '/aanpak' },
  { label: 'Expertise', href: '/expertise' },
  { label: 'Praktijk', href: '/expertise/praktijkcases' },
  { label: 'Over ons', href: '/over-ons' },
  { label: 'Contact', href: '/contact' },
];

export function Footer() {
  return (
    <footer className="bg-navy text-[16px] text-op-navy">
      <div className="mx-auto grid max-w-[1280px] min-[2200px]:max-w-[1440px] gap-12 px-6 pt-20 pb-10 md:grid-cols-[1.4fr_0.8fr_1.2fr_1.2fr] md:px-12 lg:px-16">
        <div>
          <Logo variant="rood-wit" />
          <p className="mt-5 font-display text-[22px] leading-snug font-light text-white">
            Grip op kwaliteit van software en processen.
            <br />
            Wij testen AFAS-implementaties, nieuwe releases en hele ketens.
          </p>
        </div>
        <nav aria-label="Footermenu">
          <h2 className="mb-3 font-sans text-[16px] font-bold text-white">QFocus</h2>
          <ul className="space-y-2">
            {menu.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white hover:underline">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Expertise">
          <h2 className="mb-3 font-sans text-[16px] font-bold text-white">Expertise</h2>
          <ul className="space-y-2">
            {themas.map((t) => (
              <li key={t.id}>
                <a href={`/expertise#${t.id}`} className="hover:text-white hover:underline">{t.titel}</a>
              </li>
            ))}
            <li>
              <a href="/expertise/afas" className="hover:text-white hover:underline">AFAS-implementaties testen</a>
            </li>
            <li>
              <a href="/expertise/praktijkcases" className="hover:text-white hover:underline">Praktijkcases</a>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 font-sans text-[16px] font-bold text-white">Contact</h2>
          <a href={`mailto:${contact.email}`} className="focus-streep text-[18px] font-semibold text-white">
            {contact.email}
          </a>
          <p className="mt-3">
            <a href={contact.linkedin} rel="noopener" className="hover:text-white hover:underline">
              LinkedIn
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-[1280px] px-6 text-[15px] md:px-12 lg:px-16 min-[2200px]:max-w-[1440px]">
        <div className="border-t border-navy-lijn py-6">
          © {new Date().getFullYear()} QFocus B.V. · KvK {contact.kvk}{' · '}
          <a href="/privacy" className="hover:text-white hover:underline">
            Privacyverklaring
          </a>
        </div>
      </div>
    </footer>
  );
}
