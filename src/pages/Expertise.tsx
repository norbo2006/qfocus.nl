import { themas } from '../content/site';
import { Container, Label } from '../components/Kop';
import { PaginaKop } from '../components/PaginaKop';
import { ContactBand } from '../components/ContactBand';
import { TekstLink } from '../components/Knop';
import { Foto } from '../components/Foto';

// Ontwerp v2: drie thema's als hoofdstukken, tekst links en een staande foto rechts, afwisselend.
export function Expertise() {
  return (
    <>
      <PaginaKop
        label="Expertise"
        titel={<>Expertise in softwaretesten<span className="text-focus">.</span></>}
        inleiding="Wij brengen structuur in het testen, maken risico’s zichtbaar en zorgen dat je met een goed onderbouwd besluit live gaat. En daarna in beheer: bij elke release opnieuw."
        beeld="expertise-kop"
        alt="Een tester werkt aan een bureau met twee schermen vol testresultaten"
        actie={{ href: '/contact', label: 'Plan een kennismaking' }}
      />
      <Container>
        <nav aria-label="Op deze pagina" className="flex flex-wrap gap-x-8 gap-y-2 border-y border-lijn py-5 text-[16px] font-semibold">
          {themas.map((t, i) => (
            <a key={t.id} href={`#${t.id}`} className="inline-flex min-h-11 items-center gap-2 text-navy hover:text-focus-donker">
              <span className="text-focus">{String(i + 1).padStart(2, '0')}</span> {t.titel}
            </a>
          ))}
          <a href="/expertise/afas" className="inline-flex min-h-11 items-center gap-2 text-navy hover:text-focus-donker">
            <span className="text-focus">04</span> AFAS testen
          </a>
          <a href="/expertise/praktijkcases" className="inline-flex min-h-11 items-center gap-2 text-navy hover:text-focus-donker">
            <span className="text-focus">05</span> Praktijkcases
          </a>
        </nav>
      </Container>
      {themas.map((t, i) => (
        <section key={t.id} id={t.id} aria-labelledby={`${t.id}-titel`} className="scroll-mt-4">
          <Container className="py-20 md:py-24">
            <Label nummer={String(i + 1).padStart(2, '0')}>Thema</Label>
            <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-last' : ''}`}>
                <div className="flex items-center gap-4">
                  <img src={`/img/iconen/${t.icoon}.svg`} alt="" width={48} height={48} className="size-12 shrink-0" />
                  <h2 id={`${t.id}-titel`} className="text-[clamp(32px,3.4vw,48px)] leading-[1.05] tracking-[-0.03em]">
                    {t.titel}
                  </h2>
                </div>
                <p className="mt-6 max-w-[640px] font-display text-[clamp(20px,1.7vw,24px)] leading-[1.45] font-light text-tekst">
                  {t.lang}
                </p>
                <ul className="mt-8 border-t border-lijn">
                  {t.punten.map((w) => (
                    <li key={w} className="flex gap-4 border-b border-lijn py-3 text-[17px]">
                      <span aria-hidden="true" className="mt-[0.8em] h-[2px] w-4 shrink-0 bg-focus" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[15px] font-bold tracking-[0.06em] text-tekst uppercase">{t.vakgebieden.join(' · ')}</p>
                {t.id === 'software-ketens-testen' && (
                  <p className="mt-6">
                    <TekstLink href="/expertise/afas">Zo testen wij AFAS-implementaties</TekstLink>
                  </p>
                )}
                {t.id === 'testmanagement-coordinatie' && (
                  <p className="mt-6">
                    <TekstLink href="/expertise/praktijkcases">Bekijk de praktijkcases</TekstLink>
                  </p>
                )}
              </div>
              <div className="lg:col-span-5">
                <Foto
                  beeld={t.beeld}
                  alt=""
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="aspect-[4/3] w-full rounded-2xl lg:aspect-[4/5]"
                />
              </div>
            </div>
          </Container>
        </section>
      ))}
      <ContactBand titel="Wat heeft jouw team nodig?" tekst="Wij denken graag mee over de expertise die past bij jouw testvraag." />
    </>
  );
}
