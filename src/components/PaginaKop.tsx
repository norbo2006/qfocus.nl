import type { ReactNode } from 'react';
import { Container, H1, Subtitel } from './Kop';
import { Knop } from './Knop';
import { QLens } from './QLens';

// Kop van een onderliggende pagina: titel, korte inleiding en een eigen beeld in de Q-lens.
export function PaginaKop(props: {
  titel: ReactNode;
  inleiding: string;
  beeld: string;
  alt: string;
  actie?: { href: string; label: string };
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="q-patroon absolute inset-0 opacity-[0.05]" />
      <Container className="relative flex flex-wrap items-center gap-14 pt-8 pb-20 md:pb-28">
        <div className="min-w-0 flex-[1_1_540px]">
          <H1 className="text-[clamp(44px,6vw,88px)]">{props.titel}</H1>
          <Subtitel className="mt-8 max-w-[600px] text-white">{props.inleiding}</Subtitel>
          {props.actie && (
            <div className="mt-10">
              <Knop href={props.actie.href}>{props.actie.label}</Knop>
            </div>
          )}
          {props.children}
        </div>
        <div className="mx-auto w-full max-w-[400px] flex-[0_1_400px] pr-[8%] md:pr-0">
          <QLens beeld={props.beeld} alt={props.alt} prioriteit />
        </div>
      </Container>
    </section>
  );
}
