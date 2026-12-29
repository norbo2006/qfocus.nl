import { aanpak, themas, praktijkvoorbeelden, praktijk } from '../content/site';
import { Container, SectieKop, Subtitel } from '../components/Kop';
import { Knop, TekstLink } from '../components/Knop';
import { ContactBand } from '../components/ContactBand';
import { Foto } from '../components/Foto';
import { Kijk } from '../components/Kijk';

// Ontwerp v2 (Norbert 29-12: "out of the box", professioneler). Redactionele opbouw:
// bovenkant op wit met de slogan, feiten, één donker vlak met onze kijk, de stappen, een index van wat wij doen,
// de praktijk en een rustige afsluiting.
const feiten = [
  { waarde: '2007', tekst: 'In het testvak sinds, in veel domeinen en sectoren' },
  { waarde: '5', tekst: 'Stappen, van de eerste risico’s tot en met beheer' },
  { waarde: '3', tekst: 'AFAS-trajecten getest die nu live zijn, in drie sectoren' },
];

const index = [
  ...themas.map((t) => ({ titel: t.titel, tekst: t.tekst, href: `/expertise#${t.id}` })),
  {
    titel: 'AFAS-implementaties en releases testen',
    tekst: 'Een vaste aanpak voor elke release, en handleidingen en instructiekaarten waarmee gebruikers goed aan de slag kunnen.',
    href: '/expertise/afas',
  },
];

export function Home() {
  return (
    <>
      <section aria-labelledby="hero-titel">
        <Container className="pt-12 md:pt-20">
          <p className="flex items-center gap-3 text-[14px] font-bold tracking-[0.14em] text-navy uppercase">
            <span aria-hidden="true" className="block size-2.5 bg-focus" />
            Softwaretesten en kwaliteit
          </p>
          <h1
            id="hero-titel"
            className="mt-8 max-w-[1100px] text-[clamp(46px,7.6vw,118px)] leading-[0.95] tracking-[-0.045em] text-balance"
          >
            Grip op kwaliteit van software en <span className="focus-streep">processen</span>.
          </h1>
          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-12">
            <Subtitel className="text-tekst lg:col-span-7">
              Een softwareoplossing moet meer doen dan werken. Ze moet waarde leveren en vertrouwen geven. Wij testen
              AFAS-implementaties, nieuwe releases en hele ketens.
            </Subtitel>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 self-end lg:col-span-5 lg:justify-end">
              <Knop href="/contact">Plan een kennismaking</Knop>
              <TekstLink href="/aanpak">Onze aanpak</TekstLink>
            </div>
          </div>
        </Container>
        <Container className="pt-12 md:pt-16">
          <Foto
            beeld="home-kop"
            alt="Collega’s bespreken samen een overzicht met grafieken op een groot scherm"
            prioriteit
            sizes="(min-width: 1280px) 1152px, 100vw"
            className="aspect-[4/3] w-full rounded-2xl object-[50%_40%] sm:aspect-[16/9] lg:aspect-[21/8]"
          />
        </Container>
      </section>

      <section aria-label="QFocus in het kort">
        <Container className="py-16 md:py-20">
          <dl className="grid gap-10 sm:grid-cols-3 sm:gap-12">
            {feiten.map((f) => (
              <div key={f.waarde} className="border-t border-lijn pt-6">
                <dt className="font-display text-[clamp(44px,5vw,72px)] leading-none font-light tracking-[-0.03em] text-navy">
                  {f.waarde}
                </dt>
                <dd className="mt-3 max-w-[280px] text-[17px] text-tekst">{f.tekst}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Kijk />

      <section aria-labelledby="aanpak-titel">
        <Container className="py-20 md:py-28">
          <SectieKop
            nummer="02"
            label="Aanpak"
            id="aanpak-titel"
            titel={<>Van risico’s tot beheer, in vijf stappen.</>}
            intro="Gestructureerd en praktisch. Wij beginnen bij de risico’s en rapporteren zo dat iedereen begrijpt waar de software staat."
          />
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {aanpak.map((a, i) => (
              <li key={a.titel} className="border-t-2 border-navy pt-5 last:border-focus">
                <span className="font-display text-[44px] leading-none font-light text-focus">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-[23px] leading-tight">{a.titel}</h3>
                <p className="mt-2 text-[16px] text-tekst">{a.kort}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12">
            <TekstLink href="/aanpak">Lees de vijf stappen</TekstLink>
          </p>
        </Container>
      </section>

      <section aria-labelledby="expertise-titel" className="bg-vlak">
        <Container className="py-20 md:py-28">
          <SectieKop
            nummer="03"
            label="Expertise"
            id="expertise-titel"
            titel="Waar wij bij helpen."
            intro="Wij brengen structuur in het testen, maken risico’s zichtbaar en zorgen dat je met een goed onderbouwd besluit live gaat."
          />
          <ul className="mt-14 border-t border-navy">
            {index.map((r, i) => (
              <li key={r.titel} className="border-b border-lijn">
                <a
                  href={r.href}
                  className="group grid gap-3 py-8 transition-colors md:grid-cols-12 md:items-baseline md:gap-8 md:py-10"
                >
                  <span className="text-[15px] font-bold text-focus md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-[clamp(26px,2.6vw,36px)] leading-tight font-extrabold text-navy group-hover:text-focus-donker md:col-span-5">
                    {r.titel}
                  </span>
                  <span className="text-[17px] text-tekst md:col-span-5">{r.tekst}</span>
                  <span aria-hidden="true" className="hidden text-[28px] text-navy transition-transform group-hover:translate-x-1 md:col-span-1 md:block md:text-right">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="praktijk-titel">
        <Container className="py-20 md:py-28">
          <SectieKop
            nummer="04"
            label="Praktijk"
            id="praktijk-titel"
            titel="Uit de praktijk."
            intro="Een rode draad: AFAS. In alle drie de trajecten gebruikten wij onze testaanpak, en alle drie zijn live."
            rechts={<TekstLink href="/expertise/praktijkcases">Alle praktijkcases</TekstLink>}
          />
          <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
            {praktijkvoorbeelden.map((p) => (
              <li key={p.klant} className="flex flex-col border-t border-navy pt-6">
                <div className="flex h-14 items-center">
                  {p.toonLogo ? (
                    <img src={p.logo} alt={p.klant} loading="lazy" className={`w-auto object-contain ${p.klant === 'A2-gemeenten' ? 'h-14' : 'h-9'}`} />
                  ) : (
                    <span className="font-display text-[26px] font-extrabold">{p.klant}</span>
                  )}
                </div>
                <p className="mt-4 text-[15px] font-bold tracking-[0.06em] text-tekst uppercase">{p.sector}</p>
                <h3 className="mt-3 text-[26px] leading-tight">{p.titel}</h3>
                <p className="mt-3 text-[17px] text-tekst">{p.kort}</p>
                <p className="mt-auto pt-6">
                  <TekstLink href={`/expertise/praktijkcases#${p.id}`}>Lees de case</TekstLink>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-14 max-w-[900px] border-t border-lijn pt-6 text-[17px] text-tekst">
            <span className="font-semibold text-navy">Ervaring in onder meer: </span>
            {praktijk.sectoren.charAt(0).toLowerCase() + praktijk.sectoren.slice(1)}
          </p>
        </Container>
      </section>

      <ContactBand
        titel="Benieuwd wat wij voor jouw organisatie kunnen betekenen?"
        tekst="Vertel ons waar je tegenaan loopt. In een kennismaking verkennen wij samen wat jouw project nodig heeft."
      />
    </>
  );
}
