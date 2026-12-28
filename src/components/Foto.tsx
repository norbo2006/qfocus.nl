// Foto's staan in public/img in meerdere breedtes. De koppen (naam eindigt op -kop) hebben de paarse
// duotoon van de huisstijl; de overige foto's zijn in kleur. Staande foto's (thema-) gaan tot 1024 px.
export function beeldBronnen(naam: string) {
  const breedtes = naam.startsWith('thema-') ? [480, 800, 1024] : [480, 800, 1024, 1536];
  return {
    src: `/img/${naam}-800.webp`,
    srcSet: breedtes.map((b) => `/img/${naam}-${b}.webp ${b}w`).join(', '),
  };
}

export function Foto({
  beeld,
  alt,
  className = '',
  sizes = '(min-width: 1024px) 45vw, 100vw',
  prioriteit = false,
}: {
  beeld: string;
  alt: string;
  className?: string;
  sizes?: string;
  prioriteit?: boolean;
}) {
  const { src, srcSet } = beeldBronnen(beeld);
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={800}
      height={800}
      loading={prioriteit ? 'eager' : 'lazy'}
      fetchPriority={prioriteit ? 'high' : 'auto'}
      decoding="async"
      className={`object-cover ${className}`}
    />
  );
}
