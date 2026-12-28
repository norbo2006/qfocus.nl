import type { ReactNode } from 'react';
import { Container, Subtitel } from './Kop';
import { Knop } from './Knop';
import { Foto } from './Foto';

// Bovenkant van elke pagina: donkerblauw met de tekst links en een foto strak tot de rechterrand.
// Op de telefoon staat de foto boven de tekst. Op hele brede schermen (vanaf 2200 px) blijft het geheel binnen
// een vlak van 1600 px: de foto eindigt dan net naast de tekstkolom, blijft scherp en de gezichten blijven in beeld.
// Eén grote, lichte Q (uit het logo) als watermerk links achter de tekst, zoals op de LinkedIn-omslag. Geen klein patroon of lens.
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
    <section aria-labelledby={props.id} className="relative overflow-hidden bg-navy text-white">
      <div className="relative mx-auto min-[2200px]:max-w-[1600px]">
      <svg
        aria-hidden="true"
        viewBox="164 391 62 62"
        className="pointer-events-none absolute top-[-18%] left-[-140px] h-[135%] w-auto -rotate-12 fill-white opacity-[0.055] max-lg:top-[38%] max-lg:left-[-35%] max-lg:h-[75%] lg:left-[-220px]"
      >
        <path d="M221.5,440.6l-5.8-5.7c3.1-4.6,4.8-10.2,4.5-16.2-.6-13.5-11.3-24.6-24.8-25.7s-30.4,12.5-29.1,29.1c1.1,13.4,12.2,24.2,25.7,24.8,6,.3,11.6-1.4,16.2-4.5l5.8,5.7c1.2,1.2,3.3,1.2,4.5,0l2.9-2.9c1.2-1.2,1.2-3.3,0-4.5ZM177.6,419.9c0-8.7,7.1-15.8,15.8-15.8s15.8,7.1,15.8,15.8-7.1,15.8-15.8,15.8-15.8-7.1-15.8-15.8Z" />
      </svg>
      <Foto
        beeld={props.beeld}
        alt={props.alt}
        prioriteit
        className="mx-6 mt-2 h-60 w-[calc(100%-3rem)] rounded-3xl sm:h-80 md:mx-12 md:w-[calc(100%-6rem)] lg:absolute lg:inset-y-0 lg:right-0 lg:m-0 lg:h-full lg:w-[44%] lg:max-w-[880px] lg:rounded-none lg:rounded-l-[48px] lg:object-[50%_25%] min-[2200px]:inset-y-12! min-[2200px]:h-[calc(100%-6rem)]! min-[2200px]:rounded-[48px]!"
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
