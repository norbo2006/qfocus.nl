import { Container, H2 } from './Kop';
import { Knop } from './Knop';

// Verwijst naar de AFAS-pagina, op de homepage en op de expertisepagina.
export function AfasBlok({ wit = false }: { wit?: boolean }) {
  return (
    <section aria-labelledby="afas-blok-titel" className={wit ? '' : 'bg-vlak'}>
      <Container className={`flex flex-wrap items-center justify-between gap-10 py-20 md:py-24 ${wit ? 'border-t border-lijn' : ''}`}>
        <div className="min-w-0 flex-[1_1_560px]">
          <p className="font-sans text-[16px] font-bold text-tekst">AFAS-implementaties</p>
          <H2 className="mt-3 max-w-[820px] text-[clamp(32px,3.8vw,52px)]">
            <span id="afas-blok-titel">
              Voer je AFAS in? Wij testen of het <span className="focus-streep">hele proces</span> werkt.
            </span>
          </H2>
          <p className="mt-5 max-w-[640px] text-tekst">
            Niet alleen of AFAS het doet, maar of het werk klopt: van invoer tot verloning, en ook na elke nieuwe release.
          </p>
        </div>
        <Knop href="/expertise/afas" variant="navy">
          Zo testen wij AFAS
        </Knop>
      </Container>
    </section>
  );
}
