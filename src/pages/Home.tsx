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

      <section id="visie" aria-labelledby="visie-titel">
        <Container className="py-24 md:py-36">
          <h2
            id="visie-titel"
            className="max-w-[1100px] text-[clamp(40px,6vw,88px)] leading-none tracking-[-0.035em]"
          >
            Software moet meer doen dan werken. Het moet <span className="focus-streep">vertrouwen</span> geven.
          </h2>
          <div className="mt-14 grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="max-w-[600px] text-[20px] text-tekst">
                Vertrouwen bij gebruikers, teams en organisaties. Dat vraagt om meer dan testen aan het einde. Wij maken
                risico’s zichtbaar, brengen rust en structuur in complexe trajecten en verbinden mensen, zodat jouw
                organisatie onderbouwd en met vertrouwen oplevert.
              </p>
              <p className="mt-8">
                <TekstLink href="/aanpak">Zo werken wij</TekstLink>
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
          <h2 id="expertise-titel" className="mb-10 font-display text-[clamp(26px,2.6vw,36px)] leading-tight font-light text-navy">
            Grip op kwaliteit. Van strategie tot oplevering.
          </h2>
          <ExpertiseThemas />
          <p className="mt-10">
            <TekstLink href="/expertise">
              Bekijk alle acht vakgebieden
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

      <section aria-labelledby="aanpak-titel">
        <Container className="py-24 md:py-36">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-12">
            <H2 className="flex-[1_1_560px]">
              <span id="aanpak-titel">Focus op risico’s. Inzicht in kwaliteit.</span>
            </H2>
            <TekstLink href="/aanpak">Lees over onze aanpak</TekstLink>
          </div>
          <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
            <span
              aria-hidden="true"
              className="absolute top-[11px] right-0 left-0 hidden h-[2px] bg-[linear-gradient(90deg,#2E2A54_0%,#2E2A54_55%,#E7411B_100%)] md:block"
            />
            {aanpak.map((a, i) => (
              <li key={a.titel} className="relative">
                <span
                  aria-hidden="true"
                  className={`relative block size-6 rounded-md border-[3px] bg-white ${i === aanpak.length - 1 ? 'border-focus' : 'border-navy'}`}
                />
                <p className="mt-6 text-[15px] font-bold tracking-wide text-tekst">Stap {i + 1}</p>
                <h3 className="mt-1 text-[28px] leading-tight">{a.titel}</h3>
                <p className="mt-3 max-w-[360px] text-[17px] text-tekst">{a.kort}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ContactBand
        titel="Meer vertrouwen in jouw software?"
        tekst="Wij denken graag mee over jouw kwaliteitsvraag. Een goed gesprek is de eerste stap."
      />
    </>
  );
}
