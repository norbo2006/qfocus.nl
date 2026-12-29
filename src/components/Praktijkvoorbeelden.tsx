import { praktijkvoorbeelden } from '../content/site';
import { Container, SectieKop } from './Kop';
import { TekstLink } from './Knop';

// Korte praktijkvoorbeelden met het officiële logo van de opdrachtgever (bron: public/img/klanten/BRONNEN.txt).
// Logo's niet bewerken of vervormen, alleen op wit. toonLogo in site.ts zet een logo uit.
export function Praktijkvoorbeelden({ titel = 'Uit de praktijk.', nummer }: { titel?: string; nummer?: string }) {
  return (
    <section aria-labelledby="praktijkvoorbeelden-titel">
      <Container className="py-20 md:py-28">
        <SectieKop
          nummer={nummer}
          label="Praktijk"
          id="praktijkvoorbeelden-titel"
          titel={titel}
          rechts={<TekstLink href="/expertise/praktijkcases">Alle praktijkcases</TekstLink>}
        />
        <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {praktijkvoorbeelden.map((p) => (
            <li key={p.klant} className="flex flex-col border-t border-navy pt-6">
              <div className="flex h-14 items-center">
                {p.toonLogo ? (
                  <img src={p.logo} alt={p.klant} loading="lazy" className={`w-auto object-contain ${p.klant === 'A2-gemeenten' ? 'h-14' : 'h-9'}`} />
                ) : (
                  <span className="font-display text-[26px] font-extrabold">{p.klant}</span>
                )}
              </div>
              <p className="mt-4 text-[15px] font-bold tracking-[0.06em] text-tekst uppercase">{p.sector}</p>
              <h3 className="mt-3 text-[26px] leading-tight">{p.titel}</h3>
              <p className="mt-3 text-[17px] text-tekst">{p.kort}</p>
              <p className="mt-auto pt-6">
                <TekstLink href={`/expertise/praktijkcases#${p.id}`}>Lees de case</TekstLink>
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
