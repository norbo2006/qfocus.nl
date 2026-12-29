import { aanpak, herkenning } from '../content/site';
import { Container, H2 } from '../components/Kop';
import { Knop, TekstLink } from '../components/Knop';
import { PaginaKop } from '../components/PaginaKop';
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
        inleiding="Een softwareoplossing moet meer doen dan werken. Ze moet waarde leveren en vertrouwen geven. Wij testen AFAS-implementaties, nieuwe releases en hele ketens."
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

      <section aria-labelledby="herken-titel">
        <Container className="pt-20 md:pt-28">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <H2 id="herken-titel" className="text-[clamp(32px,3.6vw,48px)]">
              Herken je dit?
            </H2>
            <div>
              <ul className="border-t-[3px] border-navy">
                {herkenning.map((h) => (
                  <li key={h.tekst} className="flex gap-5 border-b border-lijn py-5 text-[19px] leading-snug text-navy md:text-[21px]">
                    <span aria-hidden="true" className="mt-[0.7em] h-[3px] w-5 shrink-0 bg-focus" />
                    <span>
                      {h.tekst}
                      {h.link && (
                        <>
                          {' '}
                          <a href={h.link.href} className="focus-streep whitespace-nowrap text-[17px] font-semibold">
                            {h.link.label}
                          </a>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[19px] text-tekst">
                Dan helpen wij je graag.{' '}
                <a href="#aanpak-titel" className="focus-streep font-semibold text-navy">
                  Zo pakken we het aan.
                </a>
              </p>
            </div>
          </div>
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
          <p className="-mt-6 mb-14 max-w-[760px] text-[19px] text-tekst">
            Verificatie is nodig, maar het succes zit in de validatie: past de oplossing bij het werkproces en doet ze wat
            gebruikers nodig hebben? Daarom betrekken wij gebruikers vroeg.
          </p>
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

      <Praktijkvoorbeelden kort sectoren />



      <ContactBand
        titel="Een testvraag of een AFAS-traject?"
        tekst="Vertel ons waar je tegenaan loopt. In een kennismaking verkennen wij samen wat jouw project nodig heeft."
      />
    </>
  );
}
