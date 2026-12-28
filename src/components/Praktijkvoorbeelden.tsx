import { praktijkvoorbeelden } from '../content/site';
import { Container, H2 } from './Kop';

// Korte praktijkvoorbeelden met de naam van de opdrachtgever. Logo's volgen zodra ze uit de officiële bron zijn overgenomen.
export function Praktijkvoorbeelden({ titel = 'Uit de praktijk.' }: { titel?: string }) {
  return (
    <section aria-labelledby="praktijkvoorbeelden-titel">
      <Container className="pb-20 md:pb-28">
        <H2 className="max-w-[900px] text-[clamp(32px,3.8vw,52px)]">
          <span id="praktijkvoorbeelden-titel">{titel}</span>
        </H2>
        <ul className="mt-12 grid gap-8 lg:grid-cols-3">
          {praktijkvoorbeelden.map((p) => (
            <li key={p.klant} className="flex flex-col rounded-lg border border-lijn p-6 md:p-8">
              <p className="font-display text-[30px] leading-none font-extrabold text-navy">{p.klant}</p>
              <p className="mt-2 text-[16px] text-tekst">{p.sector}</p>
              <h3 className="mt-6 border-t-[3px] border-focus pt-5 text-[24px] leading-tight">{p.titel}</h3>
              <p className="mt-3 text-[17px] text-tekst">{p.tekst}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
