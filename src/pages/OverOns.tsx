import { over } from '../content/site';
import { Container, SectieKop } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';
import { TekstLink } from '../components/Knop';
import { Foto } from '../components/Foto';

// Over ons in de wij-vorm (Norbert 29-12): ervaring in domeinen en sectoren, passie voor kwaliteit en kernwaarden.
// Geen persoonlijk verhaal, geen verzonnen team, geen startdatum van QFocus.
export function OverOns() {
  return (
    <>
      <PaginaKop
        label="Over ons"
        titel={<>Software die waarde levert en vertrouwen geeft<span className="text-focus">.</span></>}
        inleiding="Sinds 2007 in het testvak, in veel verschillende domeinen en sectoren. Wij houden van ons vak en zijn pas tevreden als de oplossing past bij het werkproces."
        beeld="over-kop"
        alt="Handen op een laptop naast een notitieboek met een schema"
      />

      <section aria-labelledby="ervaring-titel">
        <Container className="py-20 md:py-28">
          <SectieKop
            nummer="01"
            label="Ervaring"
            id="ervaring-titel"
            titel="Ervaring in veel domeinen."
            intro="Van het testen van AFAS-implementaties en ketens met meerdere leveranciers tot embedded systemen aan boord van marineschepen, webapplicaties en mobiele apps."
          />
          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:col-span-7">
              {over.ervaring.map((e) => (
                <article key={e.titel} className="border-t border-navy py-6">
                  <h3 className="text-[23px] leading-tight">{e.titel}</h3>
                  <p className="mt-2 text-[16px] text-tekst">{e.tekst}</p>
                </article>
              ))}
            </div>
            <div className="lg:col-span-5">
              <Foto
                beeld="over-training"
                alt="Een kleine training in een vergaderruimte, met een trainer bij een scherm"
                sizes="(min-width: 1024px) 460px, 100vw"
                className="aspect-[3/2] w-full rounded-2xl"
              />
              <p className="mt-6 text-[16px] text-tekst">
                <strong className="text-navy">Sectoren:</strong> {over.sectoren}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="waarden-titel" className="bg-vlak">
        <Container className="py-20 md:py-28">
          <SectieKop
            nummer="02"
            label="Waar wij voor staan"
            id="waarden-titel"
            titel={<>Passie voor <span className="focus-streep">kwaliteit</span>.</>}
            intro="Wij nemen de risico’s serieus, betrekken gebruikers vroeg en brengen rust en structuur. Zo zorgen wij dat business, IT en leveranciers elkaar begrijpen."
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-lijn sm:grid-cols-2 lg:grid-cols-4">
            {over.kernwaarden.map((k, i) => (
              <li key={k.titel} className="bg-white p-8">
                <span className="font-display text-[36px] leading-none font-light text-focus">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 text-[26px] leading-tight">{k.titel}</h3>
                <p className="mt-3 text-[17px] text-tekst">{k.tekst}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-12">
            <p className="text-[17px] text-tekst lg:col-span-7">
              {over.methoden} <strong className="text-navy">Kennis in huis:</strong> {over.kennis}
            </p>
            <p className="self-end lg:col-span-5">
              <TekstLink href="/aanpak">Lees hoe wij werken</TekstLink>
            </p>
          </div>
        </Container>
      </section>

      <ContactBand titel="Even sparren?" tekst="Vertel waar je tegenaan loopt. Wij denken graag met je mee." />
    </>
  );
}
