import { praktijk, praktijkvoorbeelden } from '../content/site';
import { Container, H2 } from './Kop';
import { TekstLink } from './Knop';

// Korte praktijkvoorbeelden met het officiële logo van de opdrachtgever (bron: public/img/klanten/BRONNEN.txt).
// Logo's niet bewerken of vervormen, en alleen op een witte achtergrond tonen.
// kort: korte tekst per klant (homepage). sectoren: één regel met sectoren onder de kaarten.
export function Praktijkvoorbeelden({
  titel = 'Uit de praktijk.',
  kort = false,
  sectoren = false,
}: {
  titel?: string;
  kort?: boolean;
  sectoren?: boolean;
}) {
  return (
    <section aria-labelledby="praktijkvoorbeelden-titel">
      <Container className={kort ? 'py-20 md:py-28' : 'pb-20 md:pb-28'}>
        <H2 className="max-w-[900px] text-[clamp(32px,3.6vw,48px)]">
          <span id="praktijkvoorbeelden-titel">{titel}</span>
        </H2>
        {kort && (
          <div className="mt-5 flex flex-wrap items-baseline gap-x-8 gap-y-3">
            <p className="max-w-[640px] text-tekst">
              Een rode draad in deze trajecten: AFAS. In alle drie gebruikten wij{' '}
              <a href="/expertise/afas#testaanpak" className="focus-streep text-navy">
                onze testaanpak voor AFAS
              </a>
              , en alle drie zijn live.
            </p>
            <TekstLink href="/expertise/praktijkcases">Bekijk de praktijkcases</TekstLink>
          </div>
        )}
        <ul className="mt-12 grid gap-8 lg:grid-cols-3">
          {praktijkvoorbeelden.map((p) => (
            <li key={p.klant} className="flex flex-col rounded-3xl border border-lijn bg-white p-6 md:p-8">
              <div className="flex h-20 items-center">
                {p.toonLogo ? (
                  <img src={p.logo} alt={p.klant} loading="lazy" className="max-h-full w-auto max-w-[220px] object-contain" />
                ) : (
                  <span className="font-display text-[26px] font-extrabold text-navy">{p.klant}</span>
                )}
              </div>
              <p className="mt-2 text-[16px] text-tekst">{p.sector}</p>
              <h3 className="mt-6 border-t-[3px] border-focus pt-5 text-[24px] leading-tight">{p.titel}</h3>
              <p className="mt-3 text-[17px] text-tekst">{kort ? p.kort : p.tekst}</p>
              <p className="mt-auto pt-6">
                <TekstLink href={`/expertise/praktijkcases#${p.id}`}>Lees de case</TekstLink>
              </p>
            </li>
          ))}
        </ul>
        {sectoren && (
          <p className="mt-10 max-w-[900px] text-tekst">
            <span className="font-semibold text-navy">Ervaring in onder meer: </span>
            {praktijk.sectoren.charAt(0).toLowerCase() + praktijk.sectoren.slice(1)}
          </p>
        )}
      </Container>
    </section>
  );
}
