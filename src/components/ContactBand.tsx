import { contact } from '../content/site';
import { Container, H2 } from './Kop';

// Ontwerp v2: afsluiting van elke pagina op wit, met een dikke navy lijn erboven. Geen extra blauw vlak vóór de footer.
export function ContactBand({ titel, tekst }: { titel: string; tekst: string }) {
  return (
    <section>
      <Container className="py-20 md:py-28">
        <div className="grid gap-10 border-t-4 border-navy pt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <H2>{titel}</H2>
            <p className="mt-5 max-w-[560px] text-[19px] text-tekst">{tekst}</p>
          </div>
          <div className="flex flex-col items-start gap-6 self-end lg:col-span-5">
            <p className="text-[14px] font-bold tracking-[0.14em] text-navy uppercase">Mail ons</p>
            <a
              href={`mailto:${contact.email}`}
              className="focus-streep -mt-3 font-display text-[clamp(28px,3vw,40px)] leading-none font-extrabold tracking-[-0.02em] text-navy hover:text-focus-donker"
            >
              {contact.email}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
