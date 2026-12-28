import { vakgebieden } from '../content/site';
import { Container } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';
import { AfasBlok } from '../components/AfasBlok';
import { TekstLink } from '../components/Knop';

export function Expertise() {
  return (
    <>
      <PaginaKop
        titel={<>De juiste expertise. <span className="text-focus">Op het juiste moment.</span></>}
        inleiding="Van teststrategie tot uitvoering en rapportage. Wij helpen teams risico’s te beheersen, kwaliteit zichtbaar te maken en onderbouwd op te leveren."
        beeld="testresultaten"
        alt="Iemand wijst op een scherm met testresultaten, naast een laptop met code"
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
              <h2 className="text-[clamp(30px,3vw,40px)] leading-tight tracking-[-0.02em]">{v.titel}</h2>
              <p className="mt-4 max-w-[680px] text-tekst">{v.tekst}</p>
              <ul className="mt-6 space-y-2">
                {v.werkzaamheden.map((w) => (
                  <li key={w} className="flex gap-4">
                    <span aria-hidden="true" className="mt-[0.6em] size-3 shrink-0 rounded-full border-[3px] border-focus" />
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
