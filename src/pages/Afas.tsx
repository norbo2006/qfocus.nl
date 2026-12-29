import { afas } from '../content/site';
import { Container, H2 } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';
import { TekstLink } from '../components/Knop';
import { Praktijkvoorbeelden } from '../components/Praktijkvoorbeelden';
import { Foto } from '../components/Foto';

export function Afas() {
  return (
    <>
      <PaginaKop
        titel={<>AFAS-implementaties testen<span className="text-focus">.</span></>}
        inleiding="Veel van ons werk draait om AFAS: van de implementatie tot het testen van nieuwe releases. Wij testen niet alleen of AFAS het doet, maar of het hele proces werkt."
        beeld="afas-kop"
        alt="Een klein projectoverleg waarin iemand een tabel op een laptop laat zien"
        actie={{ href: '/contact', label: 'Bespreek jouw AFAS-traject' }}
      />
      <Container className="py-20 md:py-28">
        <div className="flex flex-wrap gap-x-16 gap-y-10">
          <div className="min-w-0 flex-[1_1_420px]">
            <H2 className="max-w-[620px]">
              Wat wij testen bij een <span className="focus-streep">AFAS-invoering</span>.
            </H2>
            <p className="mt-6 max-w-[560px] text-[20px] text-tekst">
              Een nieuw AFAS raakt HR, salaris, financiën en de systemen eromheen. Wij brengen structuur in het testen, zodat
              key-users, projectteam, leverancier en beheer weten wat er is getest en wat nog aandacht vraagt.
            </p>
            <p className="mt-6 max-w-[560px] text-tekst">
              <strong className="text-navy">Ervaring met:</strong> {afas.onderdelen}
            </p>
            <Foto
              beeld="afas-praktijk"
              alt="Een medewerker controleert gegevens op een scherm en vergelijkt ze met een uitgeprinte lijst"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="mt-10 aspect-[3/2] w-full max-w-[560px] rounded-3xl"
            />
          </div>
          <div className="min-w-0 flex-[1_1_420px]">
            <h3 className="font-sans text-[16px] font-bold">Waar wij bij helpen</h3>
            <ul className="mt-5 space-y-3">
              {afas.hulp.map((h) => (
                <li key={h} className="flex gap-4">
                  <span aria-hidden="true" className="mt-[0.75em] h-[3px] w-4 shrink-0 bg-focus" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-20 grid gap-12 border-t-[3px] border-navy pt-12 md:grid-cols-3">
          {afas.fases.map((f) => (
            <article key={f.titel}>
              <h3 className="text-[28px] leading-tight">{f.titel}</h3>
              <p className="mt-4 text-tekst">{f.tekst}</p>
            </article>
          ))}
        </div>
        <p className="mt-14">
          <TekstLink href="/expertise">Bekijk al onze vakgebieden</TekstLink>
        </p>
      </Container>
      <Praktijkvoorbeelden titel="AFAS-trajecten uit de praktijk." />
      <ContactBand
        titel="Staat er een AFAS-traject op de planning?"
        tekst="Vertel ons waar je staat. Wij denken mee over een testaanpak die past bij jouw implementatie of releaseproces."
      />
    </>
  );
}
