import { useState } from 'react';
import { themas } from '../content/site';
import { Foto } from './Foto';

// Interactieve lijst: bij hover of toetsenbordfocus wisselt het beeld en verschijnt de toelichting.
// Elk thema is ook een gewone link naar het eerste vakgebied op de expertisepagina.
export function ExpertiseThemas() {
  const [actief, setActief] = useState(0);
  return (
    <div className="flex flex-wrap items-center gap-16 lg:gap-20">
      <ul className="min-w-0 flex-[1_1_520px]">
        {themas.map((t, i) => {
          const aan = i === actief;
          return (
            <li key={t.titel} className="border-b border-navy-lijn">
              <a
                href={`/expertise#${t.anker}`}
                onMouseEnter={() => setActief(i)}
                onFocus={() => setActief(i)}
                className="group flex items-baseline gap-6 py-6"
              >
                <span
                  aria-hidden="true"
                  className={`size-[18px] shrink-0 -translate-y-1 rounded-full border-4 transition-colors ${aan ? 'border-focus' : 'border-navy-zacht'}`}
                />
                <span className="block">
                  <span
                    className={`block font-display text-[clamp(34px,4vw,58px)] leading-[1.05] font-extrabold tracking-[-0.03em] transition-opacity ${aan ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`}
                  >
                    {t.titel}
                  </span>
                  <span className={aan ? 'block' : 'hidden'}>
                    <span className="mt-3 block max-w-[520px] text-op-navy">{t.tekst}</span>
                    <span className="mt-2 block text-[16px] font-semibold text-white">{t.vakgebieden.join(' · ')}</span>
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <div className="hidden w-full max-w-[400px] flex-[0_1_400px] lg:block">
        <Foto beeld={themas[actief].beeld} alt="" sizes="400px" className="aspect-[4/5] w-full rounded-3xl" />
      </div>
    </div>
  );
}
