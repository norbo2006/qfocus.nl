import { aanpak, praktijk } from '../content/site';
import { Container, H2 } from '../components/Kop';
import { Knop, TekstLink } from '../components/Knop';
import { PaginaKop } from '../components/PaginaKop';
import { AfasBlok } from '../components/AfasBlok';
import { ContactBand } from '../components/ContactBand';
import { Praktijkvoorbeelden } from '../components/Praktijkvoorbeelden';
import { ExpertiseThemas } from '../components/ExpertiseThemas';
import { Foto } from '../components/Foto';

export function Home() {
  return (
    <>
      <PaginaKop
        id="hero-titel"
        groot
        titel={<>Grip op kwaliteit van software en processen<span className="text-focus">.</span></>}
        inleiding="Wij testen waar de risico’s zitten. Zo krijg jij inzicht in kwaliteit en vertrouwen in de oplevering."
        beeld="home-kop"
        alt="Collega’s bespreken samen een overzicht met grafieken op een groot scherm"
      >
        <div className="mt-10 flex flex-wrap items-center gap-8">
          <Knop href="/aanpak">Ontdek onze aanpak</Knop>
          <TekstLink href="/expertise" licht>
            Onze expertise
          </TekstLink>
        </div>
      </PaginaKop>

      <section aria-labelledby="aanpak-titel">
        <Container className="py-24 md:py-32">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-12">
            <H2 className="flex-[1_1_560px]">
              <span id="aanpak-titel">
                Zo werken wij, in vijf <span className="focus-streep">stappen</span>.
              </span>
            </H2>
            <TekstLink href="/aanpak">Lees over onze aanpak</TekstLink>
          </div>
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            <span
              aria-hidden="true"
              className="absolute top-[11px] right-0 left-0 hidden h-[2px] bg-[linear-gradient(90deg,#2E2A54_0%,#2E2A54_60%,#E7411B_100%)] lg:block"
            />
            {aanpak.map((a, i) => (
              <li key={a.titel} className="relative">
                <span
                  aria-hidden="true"
                  className={`relative block size-6 rounded-md border-[3px] bg-white ${i === aanpak.length - 1 ? 'border-focus' : 'border-navy'}`}
                />
                <p className="mt-6 text-[15px] font-bold tracking-wide text-tekst">Stap {i + 1}</p>
                <h3 className="mt-1 text-[24px] leading-tight">{a.titel}</h3>
                <p className="mt-3 text-[16px] text-tekst">{a.kort}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="visie" aria-labelledby="visie-titel">
        <Container className="border-t border-lijn py-24 md:py-36">
          <h2
            id="visie-titel"
            className="max-w-[1100px] text-[clamp(40px,6vw,88px)] leading-none tracking-[-0.035em]"
          >
            Nieuwe systemen <span className="focus-streep">gecontroleerd live</span>, en daarna goed houden.
          </h2>
          <div className="mt-14 grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="max-w-[600px] text-[20px] text-tekst">
                Een nieuw systeem raakt mensen, processen en koppelingen. Wij testen vanaf de eerste risico’s tot en met de
                livegang en daarna, zodat business, IT en leveranciers weten wat er is getest.
              </p>
              <p className="mt-8">
                <TekstLink href="/over-ons">Meer over ons</TekstLink>
              </p>
            </div>
            <Foto
              beeld="home-praktijk"
              alt="Een medewerker werkt met nieuwe software op een laptop terwijl een collega meekijkt"
              sizes="(min-width: 1024px) 600px, 100vw"
              className="aspect-[3/2] w-full rounded-3xl lg:order-first"
            />
          </div>
        </Container>
      </section>

      <section id="expertise" aria-labelledby="expertise-titel" className="bg-vlak text-navy">
        <Container className="py-24 md:py-36">
          <H2 id="expertise-titel" className="mb-12 max-w-[900px]">
            Van teststrategie tot en met de <span className="focus-streep">livegang</span>.
          </H2>
          <ExpertiseThemas />
          <p className="mt-10">
            <TekstLink href="/expertise">
              Bekijk onze expertise
            </TekstLink>
          </p>
        </Container>
      </section>

      <section aria-labelledby="praktijk-titel">
        <Container className="pt-24 pb-16 md:pt-36 md:pb-20">
          <H2 className="max-w-[900px]">
            <span id="praktijk-titel">Rust en structuur in complexe trajecten.</span>
          </H2>
          <ul className="mt-14 grid gap-x-12 gap-y-10 border-t-[3px] border-navy pt-10 md:grid-cols-3">
            {praktijk.trajecten.map((t) => (
              <li key={t.titel}>
                <h3 className="text-[26px] leading-tight">{t.titel}</h3>
                <p className="mt-3 text-tekst">{t.tekst}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-[820px] text-tekst">
            <span className="font-semibold text-navy">Ervaring in onder meer: </span>
            {praktijk.sectoren.charAt(0).toLowerCase() + praktijk.sectoren.slice(1)}
          </p>
        </Container>
      </section>

      <Praktijkvoorbeelden />

      <AfasBlok />


      <ContactBand
        titel="Een testvraag of een AFAS-traject?"
        tekst="Wij denken graag mee over jouw kwaliteitsvraag. Een goed gesprek is de eerste stap."
      />
    </>
  );
}
