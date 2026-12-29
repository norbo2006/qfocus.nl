import { praktijkvoorbeelden } from '../content/site';
import { Container, H2 } from './Kop';

// Korte praktijkvoorbeelden met het officiële logo van de opdrachtgever (bron: public/img/klanten/BRONNEN.txt).
// Logo's niet bewerken of vervormen, en alleen op een witte achtergrond tonen.
// kort: op de homepage staan de logo's al in de vertrouwensstrook; daar per klant de korte tekst zonder logo.
export function Praktijkvoorbeelden({ titel = 'Uit de praktijk.', kort = false }: { titel?: string; kort?: boolean }) {
  return (
    <section aria-labelledby="praktijkvoorbeelden-titel">
      <Container className={kort ? 'py-20 md:py-28' : 'pb-20 md:pb-28'}>
        <H2 className="max-w-[900px] text-[clamp(32px,3.6vw,48px)]">
          <span id="praktijkvoorbeelden-titel">{titel}</span>
        </H2>
        <ul className="mt-12 grid gap-8 lg:grid-cols-3">
          {praktijkvoorbeelden.map((p) => (
            <li key={p.klant} className="flex flex-col rounded-3xl border border-lijn bg-white p-6 md:p-8">
              {kort ? (
                <p className="text-[16px] text-tekst">
                  <span className="font-bold text-navy">{p.klant}</span> · {p.sector}
                </p>
              ) : (
                <>
                  <div className="flex h-20 items-center">
                    <img src={p.logo} alt={p.klant} loading="lazy" className="max-h-full w-auto max-w-[220px] object-contain" />
                  </div>
                  <p className="mt-2 text-[16px] text-tekst">{p.sector}</p>
                </>
              )}
              <h3 className={`border-t-[3px] border-focus pt-5 text-[24px] leading-tight ${kort ? 'mt-4' : 'mt-6'}`}>{p.titel}</h3>
              <p className="mt-3 text-[17px] text-tekst">{kort ? p.kort : p.tekst}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
