import { afas } from '../content/site';
import { Container, SectieKop } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';
import { TekstLink } from '../components/Knop';
import { Praktijkvoorbeelden } from '../components/Praktijkvoorbeelden';
import { Foto } from '../components/Foto';

// Ontwerp v2: releases testen als kern (vier stappen, wat je krijgt), daarna implementatie testen en de praktijk.
export function Afas() {
  return (
    <>
      <PaginaKop
        label="AFAS"
        titel={<>AFAS-implementaties en releases testen<span className="text-focus">.</span></>}
        inleiding="Veel van ons werk draait om AFAS. Wij testen implementaties en nieuwe releases, en maken handleidingen en instructiekaarten waarmee gebruikers goed aan de slag kunnen."
        beeld="afas-kop"
        alt="Een klein projectoverleg waarin iemand een tabel op een laptop laat zien"
        actie={{ href: '/contact', label: 'Bespreek jouw AFAS-traject' }}
      />
      <section id="releases" aria-labelledby="releases-titel" className="scroll-mt-4">
        <Container className="py-20 md:py-28">
          <SectieKop
            nummer="01"
            label="Releases"
            id="releases-titel"
            titel={<>Elke AFAS-release, met een vaste aanpak.</>}
            intro="Bij elke nieuwe versie van AFAS horen releasenotes, en de updatedatum is vooraf bekend. Daardoor is het testen te plannen, in plaats van telkens ad hoc."
          />
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {afas.releaseStappen.map((st, i) => (
              <li key={st.titel} className="border-t-2 border-navy pt-5 last:border-focus">
                <span className="font-display text-[44px] leading-none font-light text-focus">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-[23px] leading-tight">{st.titel}</h3>
                <p className="mt-2 text-[16px] text-tekst">{st.tekst}</p>
              </li>
            ))}
          </ol>
          <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h3 className="text-[clamp(26px,2.4vw,34px)] leading-tight">Wat je van ons krijgt</h3>
              <ul className="mt-6 border-t border-navy">
                {afas.krijgt.map((k) => (
                  <li key={k.titel} className="grid gap-2 border-b border-lijn py-6 sm:grid-cols-[220px_1fr] sm:gap-8">
                    <span className="font-display text-[21px] leading-tight font-extrabold">{k.titel}</span>
                    <span className="text-[17px] text-tekst">{k.tekst}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <Foto
                beeld="afas-praktijk"
                alt="Een medewerker controleert gegevens op een scherm en vergelijkt ze met een uitgeprinte lijst"
                sizes="(min-width: 1024px) 460px, 100vw"
                className="aspect-[3/2] w-full rounded-2xl"
              />
              <div className="mt-6 border-l-4 border-focus pl-6">
                <p className="text-[14px] font-bold tracking-[0.14em] text-navy uppercase">In de praktijk</p>
                <p className="mt-2 text-[18px] text-navy">
                  Bij Asito testen wij sinds de livegang in januari 2025 elke AFAS-release, binnen de releasekalender.
                </p>
                <p className="mt-3">
                  <TekstLink href="/expertise/praktijkcases#asito">Lees de case</TekstLink>
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="invoeren" aria-labelledby="invoeren-titel" className="scroll-mt-4 bg-vlak">
        <Container className="py-20 md:py-28">
          <SectieKop
            nummer="02"
            label="Implementatie"
            id="invoeren-titel"
            titel="Een AFAS-implementatie testen."
            intro={
              <>
                Een nieuw AFAS raakt HR, salaris, financiën en de systemen eromheen. Wij testen of het werkt, met dezelfde
                vijf stappen als in <a href="/aanpak" className="focus-streep text-navy">onze aanpak</a>. Zo werkten wij bij
                Asito, Flynth en de A2-gemeenten, en alle drie zijn live met AFAS.
              </>
            }
          />
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {afas.stappen.map((st, i) => (
              <li key={st.titel} className="border-t-2 border-navy pt-5 last:border-focus">
                <span className="font-display text-[36px] leading-none font-light text-navy">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-[21px] leading-tight">{st.titel}</h3>
                <p className="mt-2 text-[16px] text-tekst">{st.tekst}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14 max-w-[820px] border-t border-lijn pt-6 text-[17px] text-tekst">
            <strong className="text-navy">Ervaring met:</strong> {afas.onderdelen} Ook maken wij handleidingen,
            instructiekaarten en trainingen voor gebruikers. Dit is onze eigen werkwijze, geen methode of keurmerk van AFAS.
          </p>
        </Container>
      </section>

      <Praktijkvoorbeelden titel="AFAS-trajecten uit de praktijk." nummer="03" />
      <ContactBand
        titel="Staat er een AFAS-traject op de planning?"
        tekst="Vertel ons waar je staat. Wij denken mee over een testaanpak die past bij jouw implementatie of releaseproces."
      />
    </>
  );
}
