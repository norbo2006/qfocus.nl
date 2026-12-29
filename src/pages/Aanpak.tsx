import { aanpak, instappen } from '../content/site';
import { TekstLink } from '../components/Knop';
import { Container, H2 } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';

// De werkwijze in vijf stappen: per stap wat wij doen, wat jij doet en wat het oplevert.
export function Aanpak() {
  return (
    <>
      <PaginaKop
        titel={<>Zo werken wij<span className="text-focus">.</span></>}
        inleiding="Wij beginnen bij de risico’s, testen samen met key-users, leveranciers en beheer, en laten zien wat is getest en wat nog openstaat."
        beeld="aanpak-kop"
        alt="Twee mensen bespreken een processchema op een whiteboard"
        actie={{ href: '/contact', label: 'Bespreek jouw testvraag' }}
      />
      {/* Rode draad (Norbert 29-12): validatie gaat over de juiste oplossing, waarin software, werkproces en mensen samen waarde leveren.
          Alleen hier uitgewerkt; niet in elk blok herhalen. */}
      <section aria-labelledby="oplossing-titel" className="bg-vlak">
        <Container className="py-20 md:py-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <H2 id="oplossing-titel" className="text-[clamp(32px,3.6vw,48px)]">
                Wij testen niet alleen de software, maar of de <span className="focus-streep">oplossing</span> werkt.
              </H2>
            </div>
            <div>
              <dl className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-3xl bg-white p-8">
                  <dt className="font-display text-[24px] leading-tight font-extrabold text-navy">Is het goed gebouwd?</dt>
                  <dd className="mt-3 text-tekst">Doet de software wat er is afgesproken? Dat noemen testers verificatie.</dd>
                </div>
                <div className="rounded-3xl bg-white p-8">
                  <dt className="font-display text-[24px] leading-tight font-extrabold text-navy">Is het de juiste oplossing?</dt>
                  <dd className="mt-3 text-tekst">
                    Werken software, werkproces en mensen samen, zodat het oplevert wat nodig is? Dat is validatie.
                  </dd>
                </div>
              </dl>
              <p className="mt-8 max-w-[680px] text-[19px] text-tekst">
                Goede software in een werkproces dat niet klopt, levert nog steeds niets op. Daarom testen wij met key-users
                aan de hand van hun echte werk, en kijken wij bij de livegang ook naar het proces, de instructie en de
                gebruikers.
              </p>
            </div>
          </div>
        </Container>
      </section>
      <Container className="py-20 md:py-28">
        <H2 className="max-w-[900px]">
          In vijf stappen van risico’s tot <span className="focus-streep">beheer</span>.
        </H2>
        <p className="mt-6 max-w-[720px] text-[20px] text-tekst">
          Elke organisatie is anders, dus wij passen de stappen aan op jouw project. De volgorde blijft gelijk: eerst weten
          waar de risico’s zitten, dan gericht testen en onderbouwd live.
        </p>
        <ol className="mt-16 border-t-[3px] border-navy">
          {aanpak.map((a, i) => (
            <li key={a.titel} id={`stap-${i + 1}`} className="scroll-mt-8 grid gap-6 border-b border-lijn py-10 lg:grid-cols-[280px_1fr] lg:gap-12">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className={`mt-1 grid size-10 shrink-0 place-items-center rounded-xl border-[3px] font-display text-[18px] font-extrabold ${i === aanpak.length - 1 ? 'border-focus text-focus-donker' : 'border-navy'}`}
                >
                  {i + 1}
                </span>
                <h3 className="text-[28px] leading-tight">{a.titel}</h3>
              </div>
              <dl className="grid gap-6 md:grid-cols-3 md:gap-8">
                <div>
                  <dt className="text-[15px] font-bold text-navy">Wat wij doen</dt>
                  <dd className="mt-2 text-[17px] text-tekst">{a.wij}</dd>
                </div>
                <div>
                  <dt className="text-[15px] font-bold text-navy">Wat jij doet</dt>
                  <dd className="mt-2 text-[17px] text-tekst">{a.jij}</dd>
                </div>
                <div>
                  <dt className="text-[15px] font-bold text-navy">Wat het oplevert</dt>
                  <dd className="mt-2 text-[17px] text-tekst">{a.oplevert}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </Container>
      <section aria-labelledby="instappen-titel">
        <Container className="pb-20 md:pb-28">
          <H2 id="instappen-titel" className="max-w-[900px] text-[clamp(32px,3.6vw,48px)]">
            Instappen kan op elk moment.
          </H2>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {instappen.map((s) => (
              <li key={s.moment} className="rounded-3xl border border-lijn bg-white p-8 md:p-10">
                <h3 className="text-[26px] leading-tight">{s.moment}</h3>
                <p className="mt-3 text-tekst">{s.tekst}</p>
                <p className="mt-5">
                  <TekstLink href={`#stap-${s.stap}`}>
                    Wij beginnen bij stap {s.stap}: {aanpak[s.stap - 1].titel}
                  </TekstLink>
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <ContactBand titel="Waar ligt jouw testvraag?" tekst="Wij denken graag mee over een aanpak die past bij jouw organisatie." />
    </>
  );
}
