import { over } from '../content/site';
import { Container, H2 } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';
import { TekstLink } from '../components/Knop';
import { Foto } from '../components/Foto';

// Over ons (Norbert 29-12): ervaring in domeinen en sectoren, passie voor kwaliteit en kernwaarden.
// Wij-vorm, geen persoonlijk verhaal, geen team of startdatum van QFocus. "In het testvak sinds 2007" mag.
export function OverOns() {
  return (
    <>
      <PaginaKop
        titel={<>Over ons<span className="text-focus">.</span></>}
        inleiding="Sinds 2007 in het testvak, in veel verschillende domeinen en sectoren. Wat ons drijft: software die waarde levert en vertrouwen geeft."
        beeld="over-kop"
        alt="Handen op een laptop naast een notitieboek met een schema"
      />

      <section aria-labelledby="ervaring-titel">
        <Container className="py-20 md:py-28">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <H2 id="ervaring-titel" className="max-w-[620px]">
                Ervaring in veel <span className="focus-streep">domeinen</span>.
              </H2>
              <p className="mt-6 max-w-[560px] text-[20px] text-tekst">
                Onze ervaring in het testvak gaat terug tot 2007. Van het testen van AFAS-implementaties en ketens met meerdere leveranciers
                tot embedded systemen aan boord van marineschepen, webapplicaties en mobiele apps.
              </p>
              <p className="mt-6 max-w-[560px] text-tekst">
                <strong className="text-navy">Sectoren:</strong> {over.sectoren}
              </p>
            </div>
            <Foto
              beeld="over-training"
              alt="Een kleine training in een vergaderruimte, met een trainer bij een scherm"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[3/2] w-full rounded-3xl"
            />
          </div>
          <div className="mt-16 grid gap-x-12 gap-y-10 border-t-[3px] border-navy pt-10 md:grid-cols-2">
            {over.ervaring.map((e) => (
              <article key={e.titel}>
                <h3 className="text-[26px] leading-tight">{e.titel}</h3>
                <p className="mt-3 text-tekst">{e.tekst}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="passie-titel" className="bg-vlak">
        <Container className="py-20 md:py-28">
          <H2 id="passie-titel" className="max-w-[900px]">
            Passie voor <span className="focus-streep">kwaliteit</span>.
          </H2>
          <p className="mt-6 max-w-[760px] text-[20px] text-tekst">
            Wij houden van ons vak. Een softwareoplossing moet meer doen dan werken: ze moet waarde leveren en vertrouwen
            geven. Daarom nemen wij de risico’s serieus, betrekken wij gebruikers vroeg en zijn wij pas tevreden als de
            oplossing past bij het werkproces. Wij brengen rust en structuur, en zorgen dat business, IT en leveranciers
            elkaar begrijpen.
          </p>
          <h3 className="mt-16 font-sans text-[16px] font-bold">Waar wij voor staan</h3>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {over.kernwaarden.map((k) => (
              <li key={k.titel} className="rounded-3xl bg-white p-8">
                <span aria-hidden="true" className="block h-1 w-10 bg-focus" />
                <h4 className="mt-6 font-display text-[26px] leading-tight font-extrabold">{k.titel}</h4>
                <p className="mt-3 text-[17px] text-tekst">{k.tekst}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-tekst">
            {over.methoden} <strong className="text-navy">Kennis in huis:</strong> {over.kennis}
          </p>
          <p className="mt-6">
            <TekstLink href="/aanpak">Lees hoe wij werken</TekstLink>
          </p>
        </Container>
      </section>

      <ContactBand titel="Kennismaken?" tekst="Vertel waar je tegenaan loopt. Wij denken graag met je mee." />
    </>
  );
}
