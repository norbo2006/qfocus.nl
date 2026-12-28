import type { ReactNode } from 'react';
import { Container, Subtitel } from './Kop';
import { Knop } from './Knop';
import { Foto } from './Foto';

// Bovenkant van elke pagina: donkerblauw met de tekst links en een foto strak tot de rechterrand.
// Op de telefoon staat de foto boven de tekst. Op hele brede schermen (vanaf 2200 px) blijft het geheel binnen
// een vlak van 1600 px: de foto eindigt dan net naast de tekstkolom, blijft scherp en de gezichten blijven in beeld.
// Geen Q-patroon of Q-lens: de Q staat alleen in het logo.
export function PaginaKop(props: {
  titel: ReactNode;
  inleiding: string;
  beeld: string;
  alt: string;
  actie?: { href: string; label: string };
  children?: ReactNode;
  groot?: boolean;
  id?: string;
}) {
  return (
    <section aria-labelledby={props.id} className="overflow-hidden bg-navy text-white">
      <div className="relative mx-auto min-[2200px]:max-w-[1600px]">
      <Foto
        beeld={props.beeld}
        alt={props.alt}
        prioriteit
        className="h-60 w-full sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[44%] lg:max-w-[880px] lg:object-[50%_25%]"
      />
      <Container className={`relative pt-10 pb-16 md:pb-24 ${props.groot ? 'lg:pt-20 lg:pb-32' : 'lg:pt-14 lg:pb-24'}`}>
        <div className="min-w-0 lg:max-w-[52%]">
          <h1
            id={props.id}
            className={`leading-[1.02] tracking-[-0.03em] text-balance ${props.groot ? 'text-[clamp(40px,5.2vw,80px)]' : 'text-[clamp(40px,4.6vw,68px)]'}`}
          >
            {props.titel}
          </h1>
          <Subtitel className="mt-7 max-w-[560px] text-op-navy">{props.inleiding}</Subtitel>
          {props.actie && (
            <div className="mt-10">
              <Knop href={props.actie.href}>{props.actie.label}</Knop>
            </div>
          )}
          {props.children}
        </div>
      </Container>
      </div>
    </section>
  );
}
