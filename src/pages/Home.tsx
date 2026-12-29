import { aanpak, praktijk, praktijkvoorbeelden } from '../content/site';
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
        inleiding="Wij testen waar de risico’s zitten. Van de eerste risicoanalyse tot en met de livegang, vaak bij de invoering van AFAS."
        beeld="home-kop"
        alt="Collega’s bespreken samen een overzicht met grafieken op een groot scherm"
      >
        <div className="mt-10 flex flex-wrap items-center gap-8">
          <Knop href="/contact">Plan een kennismaking</Knop>
          <TekstLink href="/aanpak" licht>
            Bekijk onze aanpak
          </TekstLink>
        </div>
      </PaginaKop>

      <section aria-label="Opdrachtgevers en sectoren" className="border-b border-lijn">
        <Container className="py-10 md:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-14">
            <p className="shrink-0 text-[16px] font-bold text-tekst">Wij testten onder meer voor</p>
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-6 md:gap-x-14">
              {praktijkvoorbeelden.map((p) => (
                <li key={p.klant} className="flex items-center">
                  {/* Het A2-logo heeft kleine tekst en mag hoger zijn, zodat de drie logo's even zwaar ogen. */}
                  <img
                    src={p.logo}
                    alt={p.klant}
                    loading="lazy"
                    className={`w-auto object-contain ${p.klant === 'A2-gemeenten' ? 'h-12 md:h-14' : 'h-7 md:h-9'}`}
                  />
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 max-w-[900px] text-[16px] text-tekst">
            <span className="font-semibold text-navy">Ervaring in onder meer: </span>
            {praktijk.sectoren.charAt(0).toLowerCase() + praktijk.sectoren.slice(1)}
          </p>
        </Container>
      </section>

      <section aria-labelledby="aanpak-titel">
        <Container className="py-20 md:py-28">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-12">
            <H2 className="flex-[1_1_560px]">
              <span id="aanpak-titel">
                Zo werken wij, in vijf <span className="focus-streep">stappen</span>.
              </span>
            </H2>
            <TekstLink href="/aanpak">Lees over onze aanpak</TekstLink>
          </div>
          <ol className="relative grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-5 lg:gap-8">
            <span
              aria-hidden="true"
              className="absolute top-[11px] right-0 left-0 hidden h-[2px] bg-[linear-gradient(90deg,#2E2A54_0%,#2E2A54_60%,#E7411B_100%)] lg:block"
            />
            {aanpak.map((a, i) => (
              <li key={a.titel} className="relative flex gap-5 sm:block">
                <span
                  aria-hidden="true"
                  className={`relative mt-1 block size-6 shrink-0 rounded-md border-[3px] bg-white sm:mt-0 ${i === aanpak.length - 1 ? 'border-focus' : 'border-navy'}`}
                />
                <div>
                  <p className="text-[15px] font-bold tracking-wide text-tekst sm:mt-6">Stap {i + 1}</p>
                  <h3 className="mt-1 text-[24px] leading-tight">{a.titel}</h3>
                  <p className="mt-2 text-[16px] text-tekst sm:mt-3">{a.kort}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>


      <section id="expertise" aria-labelledby="expertise-titel" className="bg-vlak text-navy">
        <Container className="py-20 md:py-28">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
            <H2 id="expertise-titel" className="max-w-[900px] flex-[1_1_560px]">
              Van teststrategie tot en met de <span className="focus-streep">livegang</span>.
            </H2>
            <TekstLink href="/expertise">Bekijk onze expertise</TekstLink>
          </div>
          <ExpertiseThemas />
        </Container>
      </section>

      <Praktijkvoorbeelden kort />

      <AfasBlok wit />


      <ContactBand
        titel="Een testvraag of een AFAS-traject?"
        tekst="Vertel ons waar je tegenaan loopt. In een kennismaking verkennen wij samen wat jouw project nodig heeft."
      />
    </>
  );
}
