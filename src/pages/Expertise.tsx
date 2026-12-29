import { vakgebieden } from '../content/site';
import { Container } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';
import { AfasBlok } from '../components/AfasBlok';
import { TekstLink } from '../components/Knop';

const ICOON: Record<string, string> = {
  testmanagement: 'kompas', testcoordinatie: 'persoon', bevindingenbeheer: 'map', kwaliteitsrapportages: 'document',
  'acceptatie-ketentesten': 'scherm', testautomatisering: 'code', 'quality-engineering': 'telefoon', 'training-coaching': 'vliegtuig',
};
export function Expertise() {
  return (
    <>
      <PaginaKop
        titel={<>Acht vakgebieden. <span className="text-focus">Eén doel: een gecontroleerde livegang.</span></>}
        inleiding="Van teststrategie en testcoördinatie tot ketentesten, regressietesten en training. Wij zetten het testen op en houden overzicht tot en met de livegang."
        beeld="expertise-kop"
        alt="Een tester werkt aan een bureau met twee schermen vol testresultaten"
        actie={{ href: '/contact', label: 'Bespreek jouw kwaliteitsvraag' }}
      />
      <Container className="flex flex-wrap gap-16 py-20 md:py-28">
        <nav aria-label="Vakgebieden" className="flex-[1_1_240px] lg:sticky lg:top-8 lg:self-start">
          <h2 className="mb-4 font-sans text-[16px] font-bold">Onze vakgebieden</h2>
          <ul className="space-y-1">
            {vakgebieden.map((v) => (
              <li key={v.id}>
                <a href={`#${v.id}`} className="inline-flex min-h-11 items-center text-tekst hover:text-navy hover:underline">
                  {v.titel}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <TekstLink href="/expertise/afas">AFAS-implementaties testen</TekstLink>
          </p>
        </nav>
        <div className="min-w-0 flex-[3_1_560px]">
          {vakgebieden.map((v) => (
            <article key={v.id} id={v.id} className="border-t border-lijn py-12 first:border-t-[3px] first:border-navy first:pt-10">
              <div className="flex items-center gap-4">
                <img src={`/img/iconen/${ICOON[v.id]}.svg`} alt="" width={40} height={40} className="size-10 shrink-0" />
                <h2 className="text-[clamp(30px,3vw,40px)] leading-tight tracking-[-0.02em]">{v.titel}</h2>
              </div>
              <p className="mt-4 max-w-[680px] text-tekst">{v.tekst}</p>
              <ul className="mt-6 space-y-2">
                {v.werkzaamheden.map((w) => (
                  <li key={w} className="flex gap-4">
                    <span aria-hidden="true" className="mt-[0.75em] h-[3px] w-4 shrink-0 bg-focus" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
      <AfasBlok wit />
      <ContactBand titel="Wat heeft jouw team nodig?" tekst="Wij denken graag mee over de expertise die past bij jouw kwaliteitsvraag." />
    </>
  );
}
