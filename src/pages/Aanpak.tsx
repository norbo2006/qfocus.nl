import { aanpak } from '../content/site';
import { Container, H2 } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';

export function Aanpak() {
  return (
    <>
      <PaginaKop
        titel={<>Focus op risico’s. <span className="text-focus">Inzicht in kwaliteit.</span></>}
        inleiding="Wij combineren een gerichte testaanpak met praktische uitvoering. Samen met jouw team werken wij aan overzicht, bruikbare feedback en onderbouwde keuzes."
        beeld="werkplek"
        alt="Twee professionals werken samen aan software bij een bureau met beeldschermen"
        actie={{ href: '/contact', label: 'Bespreek jouw kwaliteitsvraag' }}
      />
      <Container className="py-20 md:py-28">
        <H2 className="max-w-[900px]">
          Van kwaliteitsvraag naar <span className="focus-streep">inzicht</span> en vertrouwen.
        </H2>
        <p className="mt-6 max-w-[720px] text-[20px] text-tekst">
          Geen vast stappenplan, maar een aanpak die past bij jouw organisatie. Samen maken wij duidelijk waar de risico’s
          liggen, wat aandacht vraagt en hoe de software ervoor staat.
        </p>
        <div className="mt-16 grid gap-12 border-t-[3px] border-navy pt-12 md:grid-cols-3">
          {aanpak.map((a) => (
            <article key={a.titel}>
              <h3 className="text-[28px] leading-tight">{a.titel}</h3>
              <p className="mt-4 text-tekst">{a.lang}</p>
            </article>
          ))}
        </div>
      </Container>
      <ContactBand titel="Waar ligt jouw kwaliteitsvraag?" tekst="Wij denken graag mee over een aanpak die past bij jouw organisatie." />
    </>
  );
}
