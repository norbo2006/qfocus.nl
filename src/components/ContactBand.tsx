import { Container, H2 } from './Kop';
import { Knop } from './Knop';

export function ContactBand({ titel, tekst }: { titel: string; tekst: string }) {
  return (
    <section className="bg-vlak">
      <Container className="flex flex-wrap items-center justify-between gap-10 py-20 md:py-24">
        <div className="flex-[1_1_520px]">
          <H2 className="text-[clamp(32px,3.6vw,48px)]">{titel}</H2>
          <p className="mt-4 max-w-[560px] text-tekst">{tekst}</p>
        </div>
        <Knop href="/contact">Plan een kennismaking</Knop>
      </Container>
    </section>
  );
}
