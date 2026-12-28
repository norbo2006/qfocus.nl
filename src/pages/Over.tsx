import { over } from '../content/site';
import { Container, H2 } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';
import { Foto } from '../components/Foto';

export function Over() {
  return (
    <>
      <PaginaKop
        titel={<>Over QFocus<span className="text-focus">.</span></>}
        inleiding="Achter QFocus staat Norbert Kerkdijk, eigenaar en specialist in softwaretesten. Hij helpt organisaties grip te krijgen op de kwaliteit van software en processen, vaak bij de invoering van AFAS."
        beeld="over-kop"
        alt="Handen op een laptop naast een notitieboek met een schema"
      />
      <Container className="py-20 md:py-28">
        <div className="flex flex-wrap gap-x-16 gap-y-10">
          <div className="min-w-0 flex-[1_1_420px]">
            <H2 className="max-w-[620px]">
              Rust en structuur, <span className="focus-streep">sinds 2007</span>.
            </H2>
            <p className="mt-6 max-w-[560px] text-[20px] text-tekst">
              Norbert werkt sinds 2007 in het testvak: als testanalist, testcoördinator, testmanager, test engineer en Scrum
              Master. In projecten en programma’s zet hij het testen op en coördineert hij het, van de eerste risico’s tot en
              met de livegang en daarna.
            </p>
            <Foto
              beeld="over-training"
              alt="Een kleine training in een vergaderruimte, met een trainer bij een scherm"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="mt-10 aspect-[3/2] w-full max-w-[560px] rounded-3xl"
            />
          </div>
          <div className="min-w-0 flex-[1_1_420px]">
            <h3 className="font-sans text-[16px] font-bold">Zo werkt Norbert</h3>
            <ul className="mt-5 space-y-3">
              {over.werkwijze.map((w) => (
                <li key={w} className="flex gap-4">
                  <span aria-hidden="true" className="mt-[0.75em] h-[3px] w-4 shrink-0 bg-focus" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <H2 className="mt-24 text-[clamp(32px,3.6vw,48px)]">Ervaring</H2>
        <div className="mt-10 grid gap-x-12 gap-y-10 border-t-[3px] border-navy pt-10 md:grid-cols-2">
          {over.ervaring.map((e) => (
            <article key={e.titel}>
              <h3 className="text-[26px] leading-tight">{e.titel}</h3>
              <p className="mt-3 text-tekst">{e.tekst}</p>
            </article>
          ))}
        </div>
        <dl className="mt-16 grid gap-8 border-t border-lijn pt-10 md:grid-cols-2">
          <div>
            <dt className="font-bold text-navy">Sectoren</dt>
            <dd className="mt-2 text-tekst">{over.sectoren}</dd>
          </div>
          <div>
            <dt className="font-bold text-navy">Opleiding</dt>
            <dd className="mt-2 text-tekst">{over.opleiding}</dd>
          </div>
        </dl>
      </Container>
      <ContactBand titel="Kennismaken?" tekst="Vertel waar je tegenaan loopt. Norbert denkt graag met je mee." />
    </>
  );
}
