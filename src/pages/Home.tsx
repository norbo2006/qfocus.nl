import { aanpak, praktijk } from '../content/site';
import { Container, H2 } from '../components/Kop';
import { Knop, TekstLink } from '../components/Knop';
import { PaginaKop } from '../components/PaginaKop';
import { AfasBlok } from '../components/AfasBlok';
import { ContactBand } from '../components/ContactBand';
import { Praktijkvoorbeelden } from '../components/Praktijkvoorbeelden';
import { ExpertiseThemas } from '../components/ExpertiseThemas';

export function Home() {
  return (
    <>
      <PaginaKop
        id="hero-titel"
        groot
        titel={<>Grip op kwaliteit van software en processen<span className="text-focus">.</span></>}
        inleiding="Wij testen waar de risico’s zitten. Zo krijg jij inzicht in kwaliteit en vertrouwen in de oplevering."
        beeld="samenwerking"
        alt="Twee professionals bespreken samen een kwaliteitsvraag achter een laptop"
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
          <div className="mt-14 flex flex-wrap items-start gap-12">
            <p className="max-w-[600px] flex-[1_1_420px] text-[20px] text-tekst">
              Vertrouwen bij gebruikers, teams en organisaties. Dat vraagt om meer dan testen aan het einde. Wij maken
              risico’s zichtbaar, brengen rust en structuur in complexe trajecten en verbinden mensen, zodat jouw
              organisatie onderbouwd en met vertrouwen oplevert.
            </p>
            <TekstLink href="/aanpak">Zo werken wij</TekstLink>
          </div>
        </Container>
      </section>

      <section id="expertise" aria-labelledby="expertise-titel" className="bg-navy text-white">
        <Container className="py-24 md:py-36">
          <h2 id="expertise-titel" className="mb-10 font-display text-[clamp(26px,2.6vw,36px)] leading-tight font-light text-op-navy">
            Grip op kwaliteit. Van strategie tot oplevering.
          </h2>
          <ExpertiseThemas />
          <p className="mt-10">
            <TekstLink href="/expertise" licht>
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
          <ul className="flex flex-col items-center -space-y-3 lg:flex-row lg:justify-center lg:space-y-0 lg:-space-x-6">
            {aanpak.map((a, i) => (
              <li
                key={a.titel}
                className={`flex aspect-square w-full max-w-[400px] flex-col justify-center rounded-full border-[3px] bg-white/80 px-12 lg:flex-[0_1_400px] lg:px-14 ${i === aanpak.length - 1 ? 'border-focus' : 'border-navy'}`}
              >
                <h3 className="mb-2 text-[28px] leading-tight">{a.titel}</h3>
                <p className="text-[16px] text-tekst">{a.kort}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactBand
        titel="Meer vertrouwen in jouw software?"
        tekst="Wij denken graag mee over jouw kwaliteitsvraag. Een goed gesprek is de eerste stap."
      />
    </>
  );
}
