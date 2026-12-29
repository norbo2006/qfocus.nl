import { aanpak, instappen } from '../content/site';
import { Container, SectieKop } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';
import { Kijk } from '../components/Kijk';

// Ontwerp v2: onze kijk (donker), dan de vijf stappen als tabel met per stap wat wij doen, wat jij doet en wat het oplevert.
export function Aanpak() {
  return (
    <>
      <PaginaKop
        label="Aanpak"
        titel={<>Zo werken wij<span className="text-focus">.</span></>}
        inleiding="Wij beginnen bij de risico’s, betrekken gebruikers vroeg en testen samen met hen de belangrijkste processen. Zo ga je met een goed onderbouwd besluit live."
        beeld="aanpak-kop"
        alt="Twee mensen bespreken een processchema op een whiteboard"
        actie={{ href: '/contact', label: 'Plan een kennismaking' }}
      />
      <div className="h-12 md:h-16" aria-hidden="true" />
      <Kijk link={false} />
      <section aria-labelledby="stappen-titel">
        <Container className="py-20 md:py-28">
          <SectieKop
            nummer="02"
            label="Vijf stappen"
            id="stappen-titel"
            titel="Van risico’s tot beheer."
            intro="Onze aanpak is gestructureerd en praktisch. Wij beginnen bij de risico’s, werken samen met business, IT en beheer, en rapporteren zo dat iedereen begrijpt waar de software staat."
          />
          <ol className="mt-14 border-t-2 border-navy">
            {aanpak.map((a, i) => (
              <li key={a.titel} id={`stap-${i + 1}`} className="grid scroll-mt-8 gap-6 border-b border-lijn py-10 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-3">
                  <span className={`font-display text-[52px] leading-none font-light ${i === aanpak.length - 1 ? 'text-focus' : 'text-navy'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 text-[26px] leading-tight">{a.titel}</h3>
                </div>
                <dl className="grid gap-6 sm:grid-cols-3 lg:col-span-9 lg:gap-8">
                  {[
                    ['Wat wij doen', a.wij],
                    ['Wat jij doet', a.jij],
                    ['Wat het oplevert', a.oplevert],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[13px] font-bold tracking-[0.12em] text-navy uppercase">{k}</dt>
                      <dd className="mt-2 text-[17px] text-tekst">{v}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section aria-labelledby="instappen-titel" className="bg-vlak">
        <Container className="py-20 md:py-28">
          <SectieKop nummer="03" label="Instappen" id="instappen-titel" titel="Instappen kan op elk moment." />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-lijn md:grid-cols-2">
            {instappen.map((s) => (
              <li key={s.moment} className="bg-white p-8 md:p-10">
                <h3 className="text-[26px] leading-tight">{s.moment}</h3>
                <p className="mt-3 text-[17px] text-tekst">{s.tekst}</p>
                <p className="mt-6">
                  <a href={`#stap-${s.stap}`} className="group inline-flex min-h-11 items-center gap-2 font-semibold text-navy hover:text-focus-donker">
                    <span className="focus-streep">
                      Wij beginnen bij stap {s.stap}: {aanpak[s.stap - 1].titel}
                    </span>
                    <span aria-hidden="true">→</span>
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <ContactBand titel="Waar ligt jouw testvraag?" tekst="Wij denken graag mee over een aanpak die past bij jouw organisatie." />
    </>
  );
}
