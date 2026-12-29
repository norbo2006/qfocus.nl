import { themas } from '../content/site';
import { Foto } from './Foto';
import { TekstLink } from './Knop';

// Drie kaarten met elk een eigen themafoto, titel, korte tekst en de bijbehorende vakgebieden (keuze Norbert 29-12).
export function ExpertiseThemas() {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {themas.map((t) => (
        <li key={t.titel} className="flex flex-col overflow-hidden rounded-3xl bg-white">
          <Foto beeld={t.beeld} alt="" sizes="(min-width: 768px) 420px, 100vw" className="aspect-[4/3] w-full" />
          <div className="flex flex-1 flex-col p-8">
            <h3 className="text-[28px] leading-tight">
              <a href={`/expertise#${t.id}`} className="hover:text-focus-donker">
                {t.titel}
              </a>
            </h3>
            <p className="mt-3 text-[17px] text-tekst">{t.tekst}</p>
            <ul className="mt-5 space-y-2">
              {t.vakgebieden.map((v) => (
                <li key={v} className="flex gap-3 text-[16px] font-semibold text-navy">
                  <span aria-hidden="true" className="mt-[0.7em] h-[3px] w-4 shrink-0 bg-focus" />
                  {v}
                </li>
              ))}
            </ul>
            {t.id === 'software-ketens-testen' && (
              <p className="mt-auto pt-6">
                <TekstLink href="/expertise/afas">Zo testen wij AFAS</TekstLink>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
