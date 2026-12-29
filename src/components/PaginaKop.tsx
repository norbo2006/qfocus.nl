import type { ReactNode } from 'react';
import { Container, Subtitel } from './Kop';
import { Knop } from './Knop';
import { Foto } from './Foto';

// Ontwerp v2: de bovenkant is wit. Klein label, grote kop links, inleiding en knop rechts,
// daaronder een brede foto over de volle breedte van de inhoud. Geen donkerblauw vlak meer bovenaan.
export function PaginaKop(props: {
  label: string;
  titel: ReactNode;
  inleiding: string;
  beeld?: string;
  alt?: string;
  actie?: { href: string; label: string };
  children?: ReactNode;
  id?: string;
}) {
  return (
    <section aria-labelledby={props.id}>
      <Container className="pt-12 md:pt-20">
        <p className="flex items-center gap-3 text-[14px] font-bold tracking-[0.14em] text-navy uppercase">
          <span aria-hidden="true" className="block size-2.5 bg-focus" />
          {props.label}
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h1
            id={props.id}
            className="text-[clamp(42px,5.6vw,84px)] leading-[1] tracking-[-0.035em] text-balance lg:col-span-7"
          >
            {props.titel}
          </h1>
          <div className="self-end lg:col-span-5">
            <Subtitel className="text-tekst">{props.inleiding}</Subtitel>
            {props.actie && (
              <div className="mt-8">
                <Knop href={props.actie.href}>{props.actie.label}</Knop>
              </div>
            )}
            {props.children}
          </div>
        </div>
      </Container>
      {props.beeld ? (
        <Container className="pt-12 pb-4 md:pt-16 md:pb-8">
          <Foto
            beeld={props.beeld}
            alt={props.alt ?? ''}
            prioriteit
            sizes="(min-width: 1280px) 1152px, 100vw"
            className="aspect-[4/3] w-full rounded-2xl object-[50%_35%] sm:aspect-[16/9] lg:aspect-[21/8]"
          />
        </Container>
      ) : (
        <div className="pt-12 md:pt-16" />
      )}
    </section>
  );
}
