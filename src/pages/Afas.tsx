import { afas } from '../content/site';
import { Container, H2 } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';
import { TekstLink } from '../components/Knop';
import { Praktijkvoorbeelden } from '../components/Praktijkvoorbeelden';
import { Foto } from '../components/Foto';

function Nummer({ n, laatste }: { n: number; laatste: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-9 shrink-0 items-center justify-center rounded-xl border-[3px] bg-white text-[16px] font-bold ${laatste ? 'border-focus text-focus-donker' : 'border-navy text-navy'}`}
    >
      {n}
    </span>
  );
}

export function Afas() {
  return (
    <>
      <PaginaKop
        titel={<>AFAS-implementaties testen<span className="text-focus">.</span></>}
        inleiding="Wij testen elke AFAS-release met een vaste aanpak, en wij testen de implementatie van een nieuw AFAS, zodat het gecontroleerd live gaat. Niet alleen of AFAS het doet, maar of het hele proces werkt."
        beeld="afas-kop"
        alt="Een klein projectoverleg waarin iemand een tabel op een laptop laat zien"
        actie={{ href: '/contact', label: 'Bespreek jouw AFAS-traject' }}
      />
      <section id="releases" aria-labelledby="releases-titel" className="scroll-mt-4">
        <Container className="py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
            <div>
              <H2 id="releases-titel" className="max-w-[760px]">
                AFAS-releases testen met een <span className="focus-streep">vaste aanpak</span>.
              </H2>
              <p className="mt-6 max-w-[640px] text-[20px] text-tekst">
                Bij elke nieuwe versie van AFAS horen releasenotes, en de updatedatum is vooraf bekend. Daardoor is het testen te
                plannen, in plaats van telkens ad hoc.
              </p>
              <ol className="mt-12 border-t-[3px] border-navy">
                {afas.releaseStappen.map((st, i) => (
                  <li key={st.titel} className="flex gap-5 border-b border-lijn py-6">
                    <Nummer n={i + 1} laatste={i === afas.releaseStappen.length - 1} />
                    <div>
                      <h3 className="text-[24px] leading-tight">{st.titel}</h3>
                      <p className="mt-2 max-w-[600px] text-tekst">{st.tekst}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:pt-4">
              <Foto
                beeld="afas-praktijk"
                alt="Een medewerker controleert gegevens op een scherm en vergelijkt ze met een uitgeprinte lijst"
                sizes="(min-width: 1024px) 480px, 100vw"
                className="aspect-[3/2] w-full rounded-3xl"
              />
              <div className="mt-8 rounded-3xl bg-vlak p-8">
                <p className="text-[16px] font-bold text-tekst">In de praktijk</p>
                <p className="mt-3 text-navy">
                  Bij Asito testen wij sinds de livegang in januari 2025 elke AFAS-release, binnen de releasekalender.
                </p>
                <p className="mt-5">
                  <TekstLink href="/expertise/praktijkcases#asito">Lees de case</TekstLink>
                </p>
              </div>
            </div>
          </div>
          <div className="mt-20">
            <h3 className="text-[clamp(28px,2.8vw,36px)] leading-tight">Wat je van ons krijgt</h3>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {afas.krijgt.map((k) => (
                <li key={k.titel} className="rounded-3xl border border-lijn bg-white p-8">
                  <span aria-hidden="true" className="block h-[3px] w-6 bg-focus" />
                  <h4 className="mt-5 font-display text-[22px] leading-tight font-extrabold text-navy">{k.titel}</h4>
                  <p className="mt-3 text-[16px] text-tekst">{k.tekst}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section id="invoeren" aria-labelledby="invoeren-titel" className="scroll-mt-4 bg-vlak">
        <Container className="py-20 md:py-28">
          <H2 id="invoeren-titel" className="max-w-[900px] text-[clamp(32px,3.6vw,48px)]">
            Een AFAS-implementatie testen.
          </H2>
          <p className="mt-6 max-w-[720px] text-tekst">
            Een nieuw AFAS raakt HR, salaris, financiën en de systemen eromheen. Jouw organisatie richt AFAS in, samen met de
            implementatiepartner. Wij testen of het werkt, met dezelfde vijf stappen als in{' '}
            <a href="/aanpak" className="focus-streep text-navy">onze aanpak</a>. Zo werkten wij bij Asito, Flynth en de
            A2-gemeenten, en alle drie zijn live met AFAS.
          </p>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {afas.stappen.map((st, i) => (
              <li key={st.titel} className="flex gap-4 sm:block">
                <Nummer n={i + 1} laatste={i === afas.stappen.length - 1} />
                <div>
                  <h3 className="text-[22px] leading-tight sm:mt-4">{st.titel}</h3>
                  <p className="mt-2 text-[16px] text-tekst">{st.tekst}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-[820px] text-tekst">
            <strong className="text-navy">Ervaring met:</strong> {afas.onderdelen} Ook maken wij handleidingen,
            instructiekaarten en trainingen voor gebruikers.
          </p>
          <p className="mt-6 text-[16px] text-tekst">Dit is onze eigen werkwijze, geen methode of keurmerk van AFAS.</p>
        </Container>
      </section>

      <Praktijkvoorbeelden titel="AFAS-trajecten uit de praktijk." kort />
      <ContactBand
        titel="Staat er een AFAS-traject op de planning?"
        tekst="Vertel ons waar je staat. Wij denken mee over een testaanpak die past bij jouw implementatie of releaseproces."
      />
    </>
  );
}
