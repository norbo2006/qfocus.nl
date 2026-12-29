import { themas } from '../content/site';
import { Container } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';
import { TekstLink } from '../components/Knop';

// Drie thema's met een icoon uit de huisstijl (public/img/iconen, zie BRONNEN.txt).
export function Expertise() {
  return (
    <>
      <PaginaKop
        titel={<>Expertise in softwaretesten<span className="text-focus">.</span></>}
        inleiding="Wij brengen structuur in het testen, maken risico’s zichtbaar en zorgen dat je met een goed onderbouwd besluit live gaat. En daarna in beheer: bij elke release opnieuw."
        beeld="expertise-kop"
        alt="Een tester werkt aan een bureau met twee schermen vol testresultaten"
        actie={{ href: '/contact', label: 'Bespreek jouw testvraag' }}
      />
      <Container className="flex flex-wrap gap-16 py-20 md:py-28">
        <nav aria-label="Thema's" className="flex-[1_1_240px] lg:sticky lg:top-8 lg:self-start">
          <h2 className="mb-4 font-sans text-[16px] font-bold">Onze expertise</h2>
          <ul className="space-y-1">
            {themas.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="inline-flex min-h-11 items-center text-tekst hover:text-navy hover:underline">
                  {t.titel}
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-3">
            <li>
              <TekstLink href="/expertise/afas">AFAS-implementaties testen</TekstLink>
            </li>
            <li>
              <TekstLink href="/expertise/praktijkcases">Praktijkcases</TekstLink>
            </li>
          </ul>
        </nav>
        <div className="min-w-0 flex-[3_1_560px]">
          {themas.map((t) => (
            <article key={t.id} id={t.id} className="border-t border-lijn py-14 first:border-t-[3px] first:border-navy first:pt-10">
              <div className="flex items-center gap-4">
                <img src={`/img/iconen/${t.icoon}.svg`} alt="" width={44} height={44} className="size-11 shrink-0" />
                <h2 className="text-[clamp(30px,3vw,40px)] leading-tight tracking-[-0.02em]">{t.titel}</h2>
              </div>
              <p className="mt-5 max-w-[680px] text-tekst">{t.lang}</p>
              <p className="mt-5 text-[16px] font-semibold text-navy">{t.vakgebieden.join(' · ')}</p>
              <ul className="mt-6 space-y-2">
                {t.punten.map((w) => (
                  <li key={w} className="flex gap-4">
                    <span aria-hidden="true" className="mt-[0.75em] h-[3px] w-4 shrink-0 bg-focus" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
              {t.id === 'software-ketens-testen' && (
                <p className="mt-8">
                  <TekstLink href="/expertise/afas">Zo testen wij AFAS-implementaties</TekstLink>
                </p>
              )}
              {t.id === 'testmanagement-coordinatie' && (
                <p className="mt-8">
                  <TekstLink href="/expertise/praktijkcases">Bekijk de praktijkcases</TekstLink>
                </p>
              )}
            </article>
          ))}
        </div>
      </Container>
      <ContactBand titel="Wat heeft jouw team nodig?" tekst="Wij denken graag mee over de expertise die past bij jouw testvraag." />
    </>
  );
}
