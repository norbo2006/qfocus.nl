import { Container, SectieKop } from './Kop';
import { TekstLink } from './Knop';

// De kernboodschap (LinkedIn, 29-12): verificatie is nodig, maar het succes zit in de validatie.
// Het enige donkerblauwe vlak op een pagina, naast de footer.
export function Kijk({ nummer = '01', link = true }: { nummer?: string; link?: boolean }) {
  return (
    <section aria-labelledby="kijk-titel" className="bg-navy text-white">
      <Container className="py-20 md:py-28">
        <SectieKop
          nummer={nummer}
          label="Onze kijk"
          id="kijk-titel"
          licht
          titel={
            <>
              Goed gebouwd is niet genoeg. Het succes zit in de <span className="focus-streep">validatie</span>.
            </>
          }
        />
        <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-navy-lijn md:grid-cols-2">
          <div className="bg-navy p-8 md:p-10">
            <dt className="text-[14px] font-bold tracking-[0.14em] text-op-navy uppercase">Verificatie</dt>
            <dd className="mt-4 font-display text-[clamp(24px,2.4vw,32px)] leading-snug font-light">
              Is het goed gebouwd? Doet de software wat er is afgesproken?
            </dd>
          </div>
          <div className="bg-navy p-8 md:p-10">
            <dt className="text-[14px] font-bold tracking-[0.14em] text-focus uppercase">Validatie</dt>
            <dd className="mt-4 font-display text-[clamp(24px,2.4vw,32px)] leading-snug font-light">
              Is het de juiste oplossing? Past ze bij het werkproces en doet ze wat gebruikers nodig hebben?
            </dd>
          </div>
        </dl>
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <p className="text-[19px] leading-relaxed text-op-navy lg:col-span-7">
            Software levert pas waarde als mensen er echt mee gaan werken, of dat nu medewerkers, klanten of consumenten
            zijn. Daarom betrekken wij gebruikers vroeg, testen wij samen met hen de belangrijkste processen en zorgen wij
            dat de software aansluit op de praktijk.
          </p>
          {link && (
            <p className="self-end lg:col-span-5">
              <TekstLink href="/aanpak" licht>
                Zo werken wij
              </TekstLink>
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
