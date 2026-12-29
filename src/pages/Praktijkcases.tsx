import { praktijkvoorbeelden } from '../content/site';
import { Container, H2 } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';
import { TekstLink } from '../components/Knop';

// Praktijkcases, onderdeel van Expertise. Alleen feiten uit het CV van december 2026: geen citaten, geen aantallen klanten van Flynth.
// Vaste opbouw per case: de vraag, onze aanpak, wat lastig was (alleen als het bekend is), het resultaat en wat er is getest.
// Een logo staat er alleen als toonLogo in site.ts op true staat.
export function Praktijkcases() {
  return (
    <>
      <PaginaKop
        label="Praktijk"
        titel={<>Praktijkcases<span className="text-focus">.</span></>}
        inleiding="Drie trajecten waarin wij het testen opzetten en coördineerden, van de eerste vraag tot en met de livegang. In alle drie speelde AFAS een hoofdrol."
        beeld="home-praktijk"
        alt="Een medewerker werkt met nieuwe software op een laptop terwijl een collega meekijkt"
        actie={{ href: '/contact', label: 'Plan een kennismaking' }}
      />
      <Container className="py-16 md:py-20">
        <nav aria-label="Cases" className="flex flex-wrap items-center gap-x-10 gap-y-3">
          <span className="text-[16px] font-bold text-tekst">Direct naar</span>
          {praktijkvoorbeelden.map((c) => (
            <TekstLink key={c.id} href={`#${c.id}`}>
              {c.klant}
            </TekstLink>
          ))}
        </nav>
      </Container>
      {praktijkvoorbeelden.map((c, i) => (
        <article key={c.id} id={c.id} aria-labelledby={`${c.id}-titel`} className={`scroll-mt-4 ${i % 2 === 1 ? 'bg-vlak' : ''}`}>
          <Container className="py-20 md:py-28">
            <div className="flex min-h-14 items-center">
              {c.toonLogo ? (
                <span className="inline-flex rounded-2xl bg-white p-4">
                  <img src={c.logo} alt={c.klant} loading="lazy" className={`w-auto max-w-[260px] object-contain ${c.klant === 'A2-gemeenten' ? 'h-16' : 'h-12'}`} />
                </span>
              ) : (
                <p className="font-display text-[28px] font-extrabold text-navy">{c.klant}</p>
              )}
            </div>
            <p className="mt-5 text-[16px] text-tekst">
              {c.sector} · {c.rol} · {c.periode}
            </p>
            <H2 id={`${c.id}-titel`} className="mt-3 max-w-[900px] text-[clamp(32px,3.6vw,48px)]">
              {c.titel}
            </H2>

            <dl className="mt-12 grid gap-8 border-t-[3px] border-navy pt-8 sm:grid-cols-3">
              {c.cijfers.map((k) => (
                <div key={k.label}>
                  <dt className="sr-only">{k.label}</dt>
                  <dd>
                    <span className="block font-display text-[clamp(40px,4.4vw,60px)] leading-none font-light tracking-[-0.03em] text-navy">
                      {k.waarde}
                    </span>
                    <span className="mt-2 block text-[16px] text-tekst">{k.label}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
              <div className="space-y-10">
                <section>
                  <h3 className="text-[24px]">De vraag</h3>
                  <p className="mt-3 max-w-[680px] text-tekst">{c.vraag}</p>
                </section>
                <section>
                  <h3 className="text-[24px]">Onze aanpak</h3>
                  <ul className="mt-4 space-y-2">
                    {c.aanpakPunten.map((p) => (
                      <li key={p} className="flex gap-4 text-tekst">
                        <span aria-hidden="true" className="mt-[0.75em] h-[3px] w-4 shrink-0 bg-focus" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                {c.lastig && (
                  <section>
                    <h3 className="text-[24px]">Wat lastig was</h3>
                    <p className="mt-3 max-w-[680px] text-tekst">{c.lastig}</p>
                  </section>
                )}
                <section>
                  <h3 className="text-[24px]">Het resultaat</h3>
                  <p className="mt-3 max-w-[680px] text-tekst">{c.resultaat}</p>
                </section>
              </div>
              <aside className="self-start rounded-3xl border border-lijn bg-white p-8">
                <h3 className="text-[22px]">Wat er is getest</h3>
                <ul className="mt-4 space-y-2">
                  {c.getest.map((g) => (
                    <li key={g} className="flex gap-3 text-[16px] font-semibold text-navy">
                      <span aria-hidden="true" className="mt-[0.7em] h-[3px] w-4 shrink-0 bg-focus" />
                      {g}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </Container>
        </article>
      ))}
      <Container className="py-16">
        <p className="flex flex-wrap gap-x-10 gap-y-3">
          <TekstLink href="/expertise/afas">Zo testen wij AFAS-implementaties</TekstLink>
          <TekstLink href="/aanpak">Lees hoe wij werken</TekstLink>
        </p>
      </Container>
      <ContactBand titel="Een vergelijkbaar traject?" tekst="Vertel ons waar je staat. Wij denken graag mee over de aanpak die bij jouw project past." />
    </>
  );
}
